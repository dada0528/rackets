import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserPreferences, RecommendationResult, RacketRecommendation, ComparisonAnalysis, StringCompareItem, StringComparisonAnalysis } from "../types";

const RECOMMENDATION_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    rackets: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Exact, official English/Alphanumeric model name (e.g. Astrox 100ZZ, TK-RYUGA II, Halbertec 8000). NO TYPOS." },
          brand: { type: Type.STRING, description: "Brand name (Yonex, Victor, Li-Ning, Mizuno, etc.)" },
          series: { type: Type.STRING, description: "Official Taiwan Distributor Chinese Series Name (e.g., 天斧, 疾光, 龍牙之刃, 雷霆, 戰戟). Do NOT literally translate English words." },
          priceRange: { type: Type.STRING, description: "Estimated price in TWD (e.g., NT$ 4,500)" },
          weight: { type: Type.STRING, description: "Available weights matching user preference (e.g., 3U, 4U)" },
          balance: { type: Type.STRING, description: "Balance description (Head Heavy, Head Light, Even)" },
          stiffness: { type: Type.STRING, description: "Shaft stiffness description (Flexible, Medium, Stiff, Extra Stiff)" },
          features: { 
            type: Type.ARRAY, 
            items: { 
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "Feature name MUST be in Traditional Chinese. If the official name is English, provide the Chinese translation or functional description (e.g. use '高剛性碳纖維' instead of 'High Modulus Graphite', use '流體力學拍框' instead of 'Aero Frame'). Do not use English only." },
                description: { type: Type.STRING, description: "Short explanation of what this feature does (1 sentence) in Traditional Chinese." }
              },
              required: ["name", "description"]
            },
            description: "List of 4 key features with explanations"
          },
          radarStats: {
            type: Type.OBJECT,
            description: "Numerical stats (1-10) for radar chart analysis.",
            properties: {
              offense: { type: Type.INTEGER, description: "Offensive power (1-10)" },
              defense: { type: Type.INTEGER, description: "Defensive capability (1-10)" },
              speed: { type: Type.INTEGER, description: "Swing speed and handling (1-10)" },
              control: { type: Type.INTEGER, description: "Shuttle control and placement (1-10)" },
              accessibility: { type: Type.INTEGER, description: "How easy it is for beginners/intermediates to use (1-10)" }
            },
            required: ["offense", "defense", "speed", "control", "accessibility"]
          },
          reason: { type: Type.STRING, description: "A short, persuasive explanation of why this fits the user in Traditional Chinese." },
          famousPlayers: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "List of famous pro players who used this racket. MUST use Traditional Chinese names (e.g., 戴資穎, 李洋, 王齊麟, 安賽龍, 山口茜, 金廷, 奈良岡功大). Do not use English." 
          },
          imageUrl: { type: Type.STRING, description: "Leave empty." }
        },
        required: ["name", "brand", "series", "priceRange", "weight", "balance", "stiffness", "features", "radarStats", "reason", "famousPlayers"]
      }
    },
    strings: {
      type: Type.ARRAY,
      description: "Recommend exactly 3 badminton strings suitable for the user's level and style.",
      items: {
        type: Type.OBJECT,
        properties: {
          brand: { type: Type.STRING, description: "Brand (e.g. Yonex, Victor, Kizuna, Mizuno)"},
          name: { type: Type.STRING, description: "Model name (e.g. BG80, VBS-66N, Z63, Exbolt 65)"},
          tension: { type: Type.STRING, description: "Recommended tension range in lbs (e.g. 24-26 lbs). Be specific based on user gender/age/level."},
          characteristic: { type: Type.STRING, description: "Key characteristic (e.g. High Repulsion, Durability, Hard Feeling) in Traditional Chinese"},
          reason: { type: Type.STRING, description: "Why this string/tension matches the racket and user style in Traditional Chinese"}
        },
        required: ["brand", "name", "tension", "characteristic", "reason"]
      }
    }
  },
  required: ["rackets", "strings"]
};

// Comparison Schema
const COMPARISON_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    winner: { type: Type.STRING, description: "The name of the racket that is generally better or stronger, or 'Tie' if equal." },
    summary: { type: Type.STRING, description: "A concise 1-2 sentence summary of the main difference (e.g. Racket A is for pure power, while Racket B is faster)." },
    powerComparison: { type: Type.STRING, description: "Detailed comparison of offensive capabilities." },
    speedComparison: { type: Type.STRING, description: "Detailed comparison of speed and maneuverability." },
    controlComparison: { type: Type.STRING, description: "Detailed comparison of control and feeling." },
    recommendation: { type: Type.STRING, description: "Final verdict: Choose A if you like X, Choose B if you like Y." }
  },
  required: ["winner", "summary", "powerComparison", "speedComparison", "controlComparison", "recommendation"]
};

// Simplified Schema for String Only Mode
const STRING_ONLY_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    strings: {
      type: Type.ARRAY,
      description: "Recommend exactly 3 badminton strings.",
      items: {
        type: Type.OBJECT,
        properties: {
          brand: { type: Type.STRING, description: "Brand (e.g. Yonex, Victor, Kizuna, Mizuno)"},
          name: { type: Type.STRING, description: "Model name (e.g. BG80, VBS-66N, Z63, Exbolt 65)"},
          tension: { type: Type.STRING, description: "Recommended tension in lbs (e.g. 24 lbs). Must be a single number or very tight range (24-25)."},
          characteristic: { type: Type.STRING, description: "Key characteristic (e.g. High Repulsion, Durability) in Traditional Chinese"},
          reason: { type: Type.STRING, description: "Detailed reason explaining why this string AND this tension is good for the user's age/gender/level."}
        },
        required: ["brand", "name", "tension", "characteristic", "reason"]
      }
    }
  },
  required: ["strings"]
};

// String Comparison Schema
const STRING_COMPARISON_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    summary: { type: Type.STRING, description: "Overall summary of the comparison." },
    strings: {
      type: Type.ARRAY,
      description: "Comparison details for each string.",
      items: {
        type: Type.OBJECT,
        properties: {
          brand: { type: Type.STRING, description: "Brand name" },
          name: { type: Type.STRING, description: "Model name" },
          diameter: { type: Type.STRING, description: "e.g. '0.65mm', '0.68mm'" },
          feeling: { type: Type.STRING, description: "Hardness/Feeling (e.g. '硬朗', '適中', '偏軟')" },
          durability: { type: Type.INTEGER, description: "1-10" },
          repulsion: { type: Type.INTEGER, description: "1-10" },
          control: { type: Type.INTEGER, description: "1-10" },
          hittingSound: { type: Type.INTEGER, description: "1-10" },
          advantages: { type: Type.ARRAY, items: { type: Type.STRING } },
          disadvantages: { type: Type.ARRAY, items: { type: Type.STRING } },
          suitableFor: { type: Type.STRING, description: "Suitable playstyle and/or rackets (e.g. '適合進攻型打法、重殺偏好者...')" }
        },
        required: ["brand", "name", "diameter", "feeling", "durability", "repulsion", "control", "hittingSound", "advantages", "disadvantages", "suitableFor"]
      }
    }
  },
  required: ["summary", "strings"]
};

// Shared String Database Context for all prompts
const STRING_DATABASE_CONTEXT = `
  REFERENCE STRING DATABASE (Select from here based on racket style):
  
  [YONEX]
  - BG65: Soft, Durable, Cheap. (For Beginners/Durability)
  - BG80: Hard, High Repulsion, Smash. (For Attackers/Heavy Hitters)
  - BG80 Power (BG80P): Hard, Repulsion+. (For Attackers)
  - BG66 Ultimax (BG66UM): High Repulsion, Crisp sound, Fragile. (For Speed/Control)
  - Exbolt 63 (BGXB63): Super thin, High Repulsion, surprisingly durable. (For Speed)
  - Exbolt 65 (BGXB65): Balanced thin gauge, durable + repulsion. (All-round)
  - Exbolt 68 (BGXB68): Harder feeling, durable, smash. (Attack)
  - Aerobite (BGAB): Hybrid, Control, Spin. (For Control/Slice)
  
  [VICTOR]
  - VBS-66N: High Repulsion, Crisp, TTY's choice. (All-round/Speed)
  - VBS-63: Super thin, Repulsion. (Speed)
  - VBS-68P: Hard feeling, Attack, Durable. (Attack)
  - VBS-70: Durable. (Beginner)
  
  [KIZUNA]
  - Z58: Super thin (0.58mm), Extreme Repulsion. (Speed/Tech)
  - Z61: Hard, Spiral weave, Smash. (Attack)
  - Z63: High Repulsion, Loud Sound. (Speed/Feedback)
  - Z63X: Hard, Repulsion. (Speed/Attack)
  - Z65: Balanced, Durable. (All-round)
  - Z66: Hard, Spiral weave, Smash. (Attack)
  - Z69: Thick, Durable. (Durability)
  
  [MIZUNO]
  - 65R: Soft, High Repulsion. (Comfort/Speed)
  - 68S: Hard, Smash, Hold. (Attack)
  - 66H: Hold, Control. (Control)

  [TOALSON]
  - ION65: Repulsion, Solid feel.
`;

// RETRY WRAPPER
// Changed default retries from 3 to 1 to reduce user wait time significantly.
async function retryOperation<T>(operation: () => Promise<T>, retries: number = 1): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await operation();
    } catch (error) {
      console.warn(`Attempt ${i + 1} failed. Retrying...`, error);
      if (i === retries - 1) throw error;
      // Exponential backoff
      await new Promise(resolve => setTimeout(resolve, 1000 * Math.pow(2, i)));
    }
  }
  throw new Error("Operation failed after retries");
}

export const getRacketRecommendations = async (preferences: UserPreferences): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Act as a STRICT and PROFESSIONAL badminton equipment expert in Taiwan (台灣羽球裝備專家).
      The user is looking for a badminton racket with the following preferences:
      ${JSON.stringify(preferences, null, 2)}
      
      Tasks:
      1. Recommend exactly 4 distinct badminton rackets that match these criteria.
      2. **Diverse Selection**: Recommend a mix of classic models and newer models.
      3. Recommend exactly 3 badminton string setups (Brand, Model, Tension).

      CRITICAL RULES FOR ACCURACY (TAIWAN MARKET):
      1. **Model Name (English/Code)**: You must use the EXACT, OFFICIAL alphanumeric model name used globally (e.g., "Astrox 100ZZ", "Nanoflare 1000Z", "TK-RYUGA II", "Halbertec 9000"). NO TYPOS.
      2. **Series Name (Chinese)**: You MUST use the OFFICIAL CHINESE MARKETING NAME used by the Taiwan distributors.
      3. **Availability**: Only recommend rackets that are currently available or very popular in the Taiwan market.
      4. **Famous Players**: You **MUST** use **Traditional Chinese names**.
      5. **Victor Tech**: If recommending a Victor racket that uses 'Free Core' technology, you **MUST** list 'Free Core (懸浮核心科技)' as the **FIRST** feature.
      6. **Feature Names**: **STRICTLY FORBIDDEN to use only English**. You MUST translate all racket feature/technology names into **Traditional Chinese**. (e.g. use "流體力學拍框" instead of "Aero Frame", "箱型結構" instead of "Box Frame", "高剛性碳纖維" instead of "High Modulus Graphite").

      STRING RECOMMENDATION RULES:
      ${STRING_DATABASE_CONTEXT}
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECOMMENDATION_SCHEMA,
        temperature: 0.2, 
        tools: [{ googleSearch: {} }]
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    return JSON.parse(jsonText) as RecommendationResult;
  });
};

export const getStringRecommendations = async (preferences: UserPreferences): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Act as a Professional Badminton Stringer (專業羽球穿線師) in Taiwan.
      The user needs advice on choosing the best badminton strings and tension.
      User Profile: ${JSON.stringify(preferences, null, 2)}
      
      Tasks:
      1. Recommend exactly 3 badminton string setups.
      
      STRING DATABASE:
      ${STRING_DATABASE_CONTEXT}
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: STRING_ONLY_SCHEMA,
        temperature: 0.2,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText);
    return { rackets: [], strings: parsed.strings };
  });
};

export const searchRacket = async (brand: string, query: string): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const searchContext = brand ? `${brand} ${query}` : query;
    const brandConstraint = brand ? `Ensure the recommended racket is specifically from the brand "${brand}".` : '';

    // Optimized prompt for speed and decisiveness
    const prompt = `
      Act as a badminton equipment expert.
      Target Search Query: "${searchContext}". ${brandConstraint}
      NOTE: The search query may be in Traditional Chinese or use colloquial nicknames (e.g., "黑金隼", "戰戟8000", "龍牙之刃", "老豆腐"). You MUST identify the corresponding official global alphanumeric model name (e.g., "TK-F C", "Halbertec 8000", "TK-RYUGA", "Astrox 99") before extracting data.

      Step 1: **IDENTIFY**: Map the user's Chinese or English query to the official global model name.
      Step 2: **SEARCH**: Use Google Search to find information specifically about this official racket model.
      Step 3: **VERIFY**: Make sure the racket you found EXACTLY represents the user's query "${query}".
      Step 4: **EXTRACT**: Extract the specifications (Weight, Balance, Stiffness, Features) for this specific racket.

      CRITICAL:
      1. **EXACT MATCH ONLY**: DO NOT recommend a different racket. If the exact target racket does not exist, return an empty 'rackets' array [].
      2. **NO AGE LIMIT**: The racket can be from any year (including very old or discontinued models). Do not limit to recent years.
      3. **Strictly No Fake Data**: If the model exists but specs are hard to find, provide your best educated estimate based on the racket series, but NEVER return a completely different racket.
      4. **Model Name**: Exact official alphanumeric name (e.g., "Astrox 100ZZ", not just "100ZZ" or "天斧").
      5. **Series Name**: Official Chinese marketing name.
      6. **Features**: Must be in Traditional Chinese.
      
      RETURN EXACTLY 1 RACKET in the 'rackets' array if found.

      STRING RULES:
      ${STRING_DATABASE_CONTEXT}
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECOMMENDATION_SCHEMA,
        temperature: 0.1, // Keep extremely low to prevent creativity
        tools: [{ googleSearch: {} }] 
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText) as RecommendationResult;
    
    // Explicitly throw NOT_FOUND if the AI returns an empty list, 
    // effectively enforcing the "Anti-Hallucination" check.
    if (!parsed.rackets || parsed.rackets.length === 0) {
      throw new Error("NOT_FOUND");
    }

    return parsed;
  });
};

export const identifyRacketFromImage = async (base64Data: string, mimeType: string): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });
    const model = 'gemini-2.5-flash';

    const prompt = `
      Act as a STRICT badminton equipment expert.
      
      Tasks:
      1. Identify the racket in the image.
      2. **VALIDATION**: 
         - If the image is blurry, generic, or NOT a badminton racket, **RETURN AN EMPTY ARRAY** for 'rackets'. 
         - **DO NOT GUESS**.
      3. Return details for ONLY THIS ONE identified racket.
      4. Recommend 3 suitable string setups.

      CRITICAL RULES:
      1. **EXACT MATCH**: Do not guess an alternative racket.
      2. **NO AGE LIMIT**: The racket can be from any year.
      3. **Model Name**: EXACT, OFFICIAL alphanumeric model name.
      4. **Series Name**: OFFICIAL CHINESE MARKETING NAME.
      5. **Feature Names**: Must be Traditional Chinese.

      STRING RULES:
      ${STRING_DATABASE_CONTEXT}

      Respond in Traditional Chinese (繁體中文).
    `;

    const imagePart = {
      inlineData: {
        data: base64Data,
        mimeType: mimeType,
      },
    };

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts: [imagePart, { text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: RECOMMENDATION_SCHEMA,
        temperature: 0.1, 
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText) as RecommendationResult;

    // Validation Check
    if (!parsed.rackets || parsed.rackets.length === 0) {
      throw new Error("NOT_FOUND");
    }

    return parsed;
  });
};

export const findSimilarRackets = async (brand: string, query: string): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const searchContext = brand ? `${brand} ${query}` : query;

    const prompt = `
      Act as a STRICT and PROFESSIONAL badminton equipment expert in Taiwan.
      The user wants to find 4 badminton rackets that have a SIMILAR playing feel to: "${searchContext}".
      
      Step 1: **IDENTIFY**: First, accurately identify the target racket specs (Weight, Balance, Stiffness) for "${searchContext}".
      Step 2: **FIND SIMILARS**: Search for EXACTLY 4 other rackets across ANY brand (or the same brand) that share similar specifications (similar stiffness and balance point) and playstyle feel. They should be legitimate alternatives.
      Step 3: **EXTRACT DATA**: Extract their full data based on the schema.
      Step 4: **EXPLAIN REASON**: In the 'reason' field, explicitly mention how it compares to the target racket "${query}" (e.g., "打感跟 ${query} 類似，但中桿稍微更硬一點...").

      CRITICAL RULES:
      1. Recommend EXACTLY 4 similar rackets. DO NOT include the original target racket in the recommendations.
      2. Recommend exactly 4 badminton string setups.
      3. **Model Name**: Exact official alphanumeric name.
      4. **Series Name**: Official Chinese marketing name.
      5. **Features**: Must be in Traditional Chinese.
      
      STRING RULES:
      ${STRING_DATABASE_CONTEXT}
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECOMMENDATION_SCHEMA,
        temperature: 0.3,
        tools: [{ googleSearch: {} }] 
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText) as RecommendationResult;
    
    if (!parsed.rackets || parsed.rackets.length === 0) {
      throw new Error("NOT_FOUND");
    }

    return parsed;
  });
};

export const findPlayerRackets = async (playerName: string): Promise<RecommendationResult> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Act as a STRICT and PROFESSIONAL badminton equipment expert in Taiwan.
      The user wants to know what badminton rackets the famous player "${playerName}" has recently used or is currently using.
      
      Step 1: **IDENTIFY**: Accurately search for the player "${playerName}" and identify EXACTLY 4 badminton rackets they have used recently or famously throughout their career. If the player is relatively new or has only used a few rackets, try your best to find 4, or include prominent models they are strongly associated with.
      Step 2: **SORT**: Sort the 4 rackets by RECENCY. The MOST RECENTLY USED racket MUST be the FIRST item in the array, followed by the next most recent, etc.
      Step 3: **EXTRACT DATA**: Extract the full data for these 4 rackets based on the schema.
      Step 4: **EXPLAIN REASON**: In the 'reason' field, explicitly mention WHEN or WHY the player used it (e.g., "戴資穎在2024年主要使用的戰拍...", "安賽龍在奧運奪金時使用的球拍...").

      CRITICAL RULES:
      1. Recommend EXACTLY 4 rackets specifically used by this player.
      2. The rackets MUST be ordered by recency, from newest (currently using/most recent) to oldest.
      3. Recommend exactly 4 badminton string setups used by this player or suitable for these rackets.
      4. **Model Name**: Exact official alphanumeric name.
      5. **Series Name**: Official Chinese marketing name.
      6. **Features**: Must be in Traditional Chinese.
      
      STRING RULES:
      ${STRING_DATABASE_CONTEXT}
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: RECOMMENDATION_SCHEMA,
        temperature: 0.3,
        tools: [{ googleSearch: {} }] 
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    const parsed = JSON.parse(jsonText) as RecommendationResult;
    
    if (!parsed.rackets || parsed.rackets.length === 0) {
      throw new Error("NOT_FOUND");
    }

    return parsed;
  });
};

export const compareRackets = async (racketA: RacketRecommendation, racketB: RacketRecommendation): Promise<ComparisonAnalysis> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
      Act as a STRICT and PROFESSIONAL badminton equipment expert in Taiwan.
      Compare the following two badminton rackets for a user trying to decide between them.

      Racket A: ${racketA.brand} ${racketA.name} (${racketA.series})
      Specs A: Weight: ${racketA.weight}, Balance: ${racketA.balance}, Stiffness: ${racketA.stiffness}
      Features A: ${racketA.features.map(f => f.name).join(', ')}

      Racket B: ${racketB.brand} ${racketB.name} (${racketB.series})
      Specs B: Weight: ${racketB.weight}, Balance: ${racketB.balance}, Stiffness: ${racketB.stiffness}
      Features B: ${racketB.features.map(f => f.name).join(', ')}

      Tasks:
      1. Determine a "Winner" (or if it's a tie/preference based).
      2. Provide a short summary of the battle.
      3. Compare Power, Speed, and Control capabilities explicitly.
      4. Give a final recommendation on who should choose which.

      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: COMPARISON_SCHEMA,
        temperature: 0.3,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    return JSON.parse(jsonText) as ComparisonAnalysis;
  });
};

export const compareStrings = async (stringsToCompare: StringCompareItem[]): Promise<StringComparisonAnalysis> => {
  return retryOperation(async () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) throw new Error("API Key not found");
    const ai = new GoogleGenAI({ apiKey });

    const stringListStr = stringsToCompare.map(s => `${s.brand} ${s.name}`).join(', ');

    const prompt = `
      Act as a STRICT and PROFESSIONAL badminton equipment expert in Taiwan.
      The user wants to compare the following badminton strings: ${stringListStr}.

      Tasks:
      1. Provide a brief overall summary comparing these strings.
      2. For each string, extract its characteristics (diameter, feeling, durability, repulsion, control, hittingSound).
      3. List 2-3 specific advantages and disadvantages for each.
      4. Suggest the most suitable playstyle and/or rackets for each string.
      
      Respond in Traditional Chinese (繁體中文).
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: STRING_COMPARISON_SCHEMA,
        temperature: 0.3,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Empty response from AI");

    return JSON.parse(jsonText) as StringComparisonAnalysis;
  });
};