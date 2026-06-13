import React, { useState, useMemo } from 'react';
import { RacketRecommendation, RadarStats, StringRecommendation, UserPreferences, RacketFeature } from '../types';
import { RefreshCw, Star, Search, X, Info, ImageIcon, Loader2, CheckSquare, Square, FileArchive, Zap, Shield, Sword, Crown, Wind, Target, Trophy, Heart, Maximize, Cpu, Sparkles } from 'lucide-react';
import { EXPLANATIONS } from '../constants';
import html2canvas from 'html2canvas';

interface ResultsProps {
  recommendations: RacketRecommendation[];
  stringRecommendations: StringRecommendation[];
  savedRackets: RacketRecommendation[];
  preferences: UserPreferences; 
  onToggleFavorite: (racket: RacketRecommendation) => void;
  onRestart: () => void;
}

interface ModalContent {
  title: string;
  content: string;
}

// ----------------------------------------------------------------------
// NEW VISUAL BARS (Stiffness & Balance)
// ----------------------------------------------------------------------

const StiffnessBar: React.FC<{ value: string; isStatic?: boolean }> = ({ value, isStatic }) => {
  // Normalize value to map to position (0% - 100%)
  // Flexible -> Medium -> Stiff -> Extra Stiff
  let position = 50;
  const val = value.toLowerCase();
  
  if (val.includes('flex') || val.includes('軟') || val.includes('柔')) position = 15;
  else if (val.includes('medium') || val.includes('適中') || val.includes('中')) position = 40;
  else if (val.includes('extra') || val.includes('極硬')) position = 95;
  else if (val.includes('stiff') || val.includes('硬')) position = 75;

  return (
    <div className={`w-full ${isStatic ? 'mb-4' : 'mb-3'}`}>
      <div className={`flex justify-between ${isStatic ? 'text-[16px]' : 'text-[10px]'} text-gray-400 font-bold mb-1 uppercase tracking-wider`}>
        <span>Flexible (軟)</span>
        <span>Stiff (硬)</span>
      </div>
      <div className={`relative w-full ${isStatic ? 'h-5' : 'h-3'} bg-gray-100 rounded-full overflow-hidden border border-gray-200`}>
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-sky-200 via-cyan-300 to-blue-500 opacity-30"></div>
        {/* Markers */}
        <div className="absolute left-[25%] top-0 bottom-0 w-[1px] bg-white/50"></div>
        <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white/50"></div>
        <div className="absolute left-[75%] top-0 bottom-0 w-[1px] bg-white/50"></div>
        {/* Indicator */}
        <div 
          className={`absolute top-0 bottom-0 ${isStatic ? 'w-6 rounded-full' : 'w-4 rounded-full'} bg-blue-500 shadow-md transition-all duration-1000 ease-out border border-white`}
          style={{ left: `calc(${position}% - ${isStatic ? '12px' : '8px'})` }}
        ></div>
      </div>
    </div>
  );
};

const BalanceBar: React.FC<{ value: string; isStatic?: boolean }> = ({ value, isStatic }) => {
  // Head Light (285mm) <-> Even (295mm) <-> Head Heavy (305mm+)
  let position = 50;
  const val = value.toLowerCase();

  if (val.includes('light') || val.includes('頭輕')) position = 15;
  else if (val.includes('heavy') || val.includes('頭重') || val.includes('attack')) position = 85;
  else position = 50; // Even

  return (
    <div className={`w-full ${isStatic ? 'mb-4' : 'mb-1'}`}>
      <div className={`flex justify-between ${isStatic ? 'text-[16px]' : 'text-[10px]'} text-gray-400 font-bold mb-1 uppercase tracking-wider`}>
        <span>Head Light (頭輕)</span>
        <span>Head Heavy (頭重)</span>
      </div>
      <div className={`relative w-full ${isStatic ? 'h-5' : 'h-3'} bg-gray-100 rounded-full overflow-hidden border border-gray-200`}>
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-200 via-yellow-200 to-rose-400 opacity-30"></div>
         {/* Markers */}
        <div className="absolute left-[33%] top-0 bottom-0 w-[1px] bg-white/50"></div>
        <div className="absolute left-[66%] top-0 bottom-0 w-[1px] bg-white/50"></div>
        {/* Indicator */}
        <div 
          className={`absolute top-0 bottom-0 ${isStatic ? 'w-6 rounded-full' : 'w-4 rounded-full'} bg-rose-500 shadow-md transition-all duration-1000 ease-out border border-white`}
          style={{ left: `calc(${position}% - ${isStatic ? '12px' : '8px'})` }}
        ></div>
      </div>
    </div>
  );
};


// ----------------------------------------------------------------------
// FEATURE VISUALIZATION SYSTEM
// ----------------------------------------------------------------------

const getFeatureTheme: (name: string, description: string) => {
  icon: React.ReactNode;
  bg: string;
  border: string;
  text: string;
  iconBg: string;
  line: string;
} = (name, description) => {
  const text = (name + description).toLowerCase();
  
  // Attack / Power
  if (text.includes('攻') || text.includes('殺') || text.includes('力') || text.includes('power') || text.includes('smash') || text.includes('box') || text.includes('hammer')) {
    return {
      icon: <Sword className="w-3 h-3" />,
      bg: "bg-rose-50",
      border: "border-rose-200",
      text: "text-rose-700",
      iconBg: "bg-rose-100",
      line: "#fda4af" // rose-300
    };
  }
  
  // Speed / Aero
  if (text.includes('速') || text.includes('快') || text.includes('風') || text.includes('speed') || text.includes('aero') || text.includes('light') || text.includes('疾')) {
    return {
      icon: <Wind className="w-3 h-3" />,
      bg: "bg-sky-50",
      border: "border-sky-200",
      text: "text-sky-700",
      iconBg: "bg-sky-100",
      line: "#7dd3fc" // sky-300
    };
  }

  // Control / Defense / Stability
  if (text.includes('控') || text.includes('穩') || text.includes('防') || text.includes('control') || text.includes('hold') || text.includes('shield')) {
    return {
      icon: <Target className="w-3 h-3" />,
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-700",
      iconBg: "bg-emerald-100",
      line: "#6ee7b7" // emerald-300
    };
  }

  // Shaft / Flex / Core / Tech
  if (text.includes('中管') || text.includes('桿') || text.includes('核心') || text.includes('core') || text.includes('shaft') || text.includes('tech') || text.includes('system') || text.includes('free') || text.includes('懸浮')) {
    return {
      icon: <Cpu className="w-3 h-3" />,
      bg: "bg-violet-50",
      border: "border-violet-200",
      text: "text-violet-700",
      iconBg: "bg-violet-100",
      line: "#c4b5fd" // violet-300
    };
  }

  // Frame / Sweet Spot
  if (text.includes('框') || text.includes('frame') || text.includes('sweet') || text.includes('甜區')) {
    return {
      icon: <Maximize className="w-3 h-3" />,
      bg: "bg-orange-50",
      border: "border-orange-200",
      text: "text-orange-700",
      iconBg: "bg-orange-100",
      line: "#fdba74" // orange-300
    };
  }

  // Default
  return {
    icon: <Sparkles className="w-3 h-3" />,
    bg: "bg-slate-50",
    border: "border-slate-200",
    text: "text-slate-600",
    iconBg: "bg-slate-100",
    line: "#cbd5e1" // slate-300
  };
};

const RacketFeatureVisualizer: React.FC<{ features: RacketFeature[], isStatic?: boolean, onShowInfo: (t: string, c: string) => void }> = ({ features, isStatic, onShowInfo }) => {
  
  // 1. Analyze Feature Location Type
  const getLocationType = (name: string, desc: string) => {
    const text = (name + desc).toLowerCase();
    
    // Shaft / Handle keywords
    if (text.includes('中管') || text.includes('shaft') || text.includes('桿') || text.includes('cap') || text.includes('handle') || text.includes('錐') || text.includes('core') || text.includes('核心') || text.includes('接') || text.includes('free') || text.includes('懸浮') || text.includes('grip') || text.includes('握柄')) {
      return 'SHAFT';
    }
    // Everything else defaults to Head/Frame (sweet spot, iso, box frame, materials usually in frame)
    return 'HEAD';
  };

  // 2. Allocate Features to Slots (TL, TR, BL, BR)
  const sortedFeatures = useMemo(() => {
    const headFeatures: RacketFeature[] = [];
    const shaftFeatures: RacketFeature[] = [];
    
    // Split
    features.slice(0, 4).forEach(f => {
      if (getLocationType(f.name, f.description) === 'SHAFT') {
        shaftFeatures.push(f);
      } else {
        headFeatures.push(f);
      }
    });

    const slots = [null, null, null, null] as (RacketFeature | null)[]; // TL, TR, BL, BR

    // Fill Top Slots (0, 1) with Head features
    if (headFeatures.length > 0) slots[0] = headFeatures.shift()!;
    if (headFeatures.length > 0) slots[1] = headFeatures.shift()!;

    // Fill Bottom Slots (2, 3) with Shaft features
    if (shaftFeatures.length > 0) slots[2] = shaftFeatures.shift()!;
    if (shaftFeatures.length > 0) slots[3] = shaftFeatures.shift()!;

    // Fill remaining empty slots with whatever is left
    const remaining = [...headFeatures, ...shaftFeatures];
    for (let i = 0; i < 4; i++) {
      if (slots[i] === null && remaining.length > 0) {
        slots[i] = remaining.shift()!;
      }
    }
    
    return slots;
  }, [features]);

  // 3. Define Coordinates (300x300 SVG)
  const getTargetPoint = (slotIndex: number, feature: RacketFeature) => {
    if (!feature) return { x: 150, y: 150 };
    const text = (feature.name + feature.description).toLowerCase();

    // Specific mapping if keyword found
    if (text.includes('sweet') || text.includes('甜區')) return { x: 150, y: 72 }; // Center of head
    if (text.includes('t') && (text.includes('joint') || text.includes('頭'))) return { x: 150, y: 130 }; // T-Joint
    
    // Handle / Free Core / Grip / Cap Logic
    if (text.includes('handle') || text.includes('grip') || text.includes('握柄') || text.includes('free') || text.includes('懸浮')) {
        return { x: 150, y: 245 }; 
    }
    // Point to y=225 (Cone/Cap area)
    if (text.includes('cap') || text.includes('錐')) {
        return { x: 150, y: 225 };
    }
    
    // Default based on Slot Position to keep lines clean
    switch (slotIndex) {
      case 0: // Top Left -> Points to Top Left Frame or Top Frame
        return { x: 112, y: 35 }; 
      case 1: // Top Right -> Points to Top Right Frame
        return { x: 188, y: 35 };
      case 2: // Bot Left -> Points to Shaft or T-Joint or Low Frame
        return text.includes('框') ? { x: 102, y: 85 } : { x: 150, y: 180 }; // 180 is mid-shaft
      case 3: // Bot Right -> Points to Shaft or T-Joint or Low Frame
        return text.includes('框') ? { x: 198, y: 85 } : { x: 150, y: 180 }; // 180 is mid-shaft
      default:
        return { x: 150, y: 150 };
    }
  };

  const anchorPoints = [
    { x: 10, y: 35 },   // TL Anchor (Top-aligned)
    { x: 290, y: 35 },  // TR Anchor
    { x: 10, y: 265 },  // BL Anchor (Bottom-aligned)
    { x: 290, y: 265 }  // BR Anchor
  ];

  // Card CSS Positioning
  const cardPositions = [
    { top: isStatic ? '8px' : '4px', left: isStatic ? '8px' : '4px', align: 'items-start text-left' },      // TL
    { top: isStatic ? '8px' : '4px', right: isStatic ? '8px' : '4px', align: 'items-end text-right' },     // TR
    { bottom: isStatic ? '8px' : '4px', left: isStatic ? '8px' : '4px', align: 'items-start text-left' },   // BL
    { bottom: isStatic ? '8px' : '4px', right: isStatic ? '8px' : '4px', align: 'items-end text-right' }    // BR
  ];

  return (
    <div className={`relative w-full ${isStatic ? 'aspect-[4/4] mt-6' : 'aspect-[4/3] mt-4 bg-slate-50/50 rounded-xl border border-slate-100 overflow-hidden shadow-inner'}`}>
      
      {/* Background for Static Mode */}
      {isStatic && (
        <div className="absolute inset-0 bg-slate-50/50 rounded-xl border border-slate-100 shadow-inner overflow-hidden">
           <div 
             className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)', backgroundSize: '20px 20px' }}
           ></div>
        </div>
      )}

      {/* Blueprint Grid Background (Dynamic Mode) */}
      {!isStatic && (
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none" 
          style={{ backgroundImage: 'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        ></div>
      )}

      {/* Main SVG Layer */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox={isStatic ? "0 -20 300 340" : "0 0 300 300"} preserveAspectRatio="xMidYMid meet">
        <defs>
          <radialGradient id="sweetSpot" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Racket Graphic */}
        <g transform="translate(0, 10)">
           {/* Shaft */}
           <line x1="150" y1="130" x2="150" y2="220" stroke="#94a3b8" strokeWidth="4" />
           {/* Handle */}
           <rect x="144" y="220" width="12" height="50" rx="2" fill="#475569" />
           <path d="M144 220 L156 220 L154 230 L146 230 Z" fill="#334155" /> {/* Cap */}
           
           {/* Frame Outer - Updated to be Oval/Isometric shape */}
           <path d="M150 130 C 135 130, 100 115, 100 72 C 100 35, 120 15, 150 15 C 180 15, 200 35, 200 72 C 200 115, 165 130, 150 130" 
                 fill="white" fillOpacity="0.7" stroke="#334155" strokeWidth="4" />
           
           {/* Sweet Spot Glow - Adjusted for oval head */}
           <ellipse cx="150" cy="72" rx="32" ry="42" fill="url(#sweetSpot)" className={!isStatic ? "animate-pulse" : ""} />
           
           {/* Strings Grid - Clipped to new frame shape */}
           <clipPath id="frameClip">
              <path d="M150 126 C 137 126, 104 113, 104 72 C 104 38, 122 19, 150 19 C 178 19, 196 38, 196 72 C 196 113, 163 126, 150 126" />
           </clipPath>
           <g clipPath="url(#frameClip)" stroke="#cbd5e1" strokeWidth="1">
              <path d="M120 20 V130 M135 20 V130 M150 20 V130 M165 20 V130 M180 20 V130" />
              <path d="M90 40 H210 M90 55 H210 M90 70 H210 M90 85 H210 M90 100 H210" />
           </g>

           {/* T-Joint */}
           <path d="M148 128 L150 135 L152 128" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </g>

        {/* Connector Lines */}
        {sortedFeatures.map((f, i) => {
          if (!f) return null;
          const target = getTargetPoint(i, f);
          const anchor = anchorPoints[i];
          const theme = getFeatureTheme(f.name, f.description);
          
          return (
            <g key={i}>
              <circle cx={target.x} cy={target.y + 10} r="3" fill={theme.line} />
              <path 
                d={`M ${anchor.x} ${anchor.y} C ${anchor.x} ${target.y + 10}, ${anchor.x} ${target.y + 10}, ${target.x} ${target.y + 10}`} 
                fill="none" 
                stroke={theme.line} 
                strokeWidth="1.5" 
                strokeDasharray="4 2"
                className={!isStatic ? "animate-dash" : ""}
                opacity="0.8"
              />
            </g>
          );
        })}
      </svg>

      {/* Feature Cards Layer */}
      <div className="absolute inset-0 p-2 z-10">
        {sortedFeatures.map((f, i) => {
           if (!f) return null;
           const pos = cardPositions[i];
           const theme = getFeatureTheme(f.name, f.description);
           
           // Font Sizes
           const titleSize = isStatic ? "text-[26px]" : "text-[12px]";
           const descSize = isStatic ? "text-[20px]" : "text-[10px]";
           const iconSize = isStatic ? "w-12 h-12" : "w-5 h-5";
           const containerWidth = isStatic ? "max-w-[46%]" : "max-w-[42%]";

           return (
             <div 
                key={i}
                className={`absolute flex flex-col ${pos.align} ${containerWidth} z-10`}
                style={{ top: pos.top, left: pos.left, right: pos.right, bottom: pos.bottom }}
                onClick={() => !isStatic && onShowInfo(f.name, f.description)}
             >
                <div 
                  className={`
                    flex items-center gap-2 px-3 py-2 rounded-xl border bg-white shadow-sm mb-2 cursor-help transition-transform hover:scale-105 hover:z-20 relative
                    ${theme.border}
                  `}
                >
                  <div className={`${iconSize} rounded-full flex items-center justify-center shrink-0 ${theme.iconBg} ${theme.text}`}>
                     {React.cloneElement(theme.icon as React.ReactElement, { className: isStatic ? "w-8 h-8" : "w-3 h-3" })}
                  </div>
                  <span className={`${titleSize} font-bold ${theme.text} ${isStatic ? 'whitespace-normal leading-tight' : 'whitespace-nowrap overflow-hidden text-ellipsis max-w-[100px]'}`}>
                    {f.name}
                  </span>
                </div>
                
                {/* Description */}
                <div 
                  className={`
                    bg-white/95 px-3 py-2 rounded-lg ${descSize} text-gray-500 font-medium leading-relaxed backdrop-blur-sm border border-gray-100 shadow-sm
                    ${!isStatic ? 'hidden sm:block' : ''} 
                  `}
                >
                   {isStatic 
                     ? f.description 
                     : (f.description.length > 25 ? f.description.substring(0, 25) + "..." : f.description)
                   }
                </div>
             </div>
           );
        })}
      </div>
      
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-dash {
          animation: dash 1s linear infinite;
        }
      `}</style>
    </div>
  );
};


// ----------------------------------------------------------------------
// ARCHETYPE SYSTEM
// ----------------------------------------------------------------------

interface Archetype {
  title: string;
  enTitle: string;
  description: string;
  color: string;
  icon: React.ReactNode;
  bgGradient: string;
}

const getArchetype = (prefs: UserPreferences): Archetype => {
  // If no preferences (e.g. direct search mode), return a generic one
  if (!prefs || Object.keys(prefs).length === 0) {
    return {
      title: "裝備獵人",
      enTitle: "The Gear Hunter",
      description: "你不被定義，清楚知道自己要什麼，專注尋找那把命中註定的神兵利器。",
      color: "text-slate-600",
      bgGradient: "from-slate-100 to-slate-200",
      icon: <Search className="w-12 h-12 text-slate-500" />
    };
  }

  const style = prefs.playStyle || '';
  const weight = prefs.weight || '';
  const level = prefs.level || '';
  const gender = prefs.gender || '';

  if (gender) {
     if (style.includes('Smash') || style.includes('Power')) {
        return {
          title: "重砲手",
          enTitle: "The Canon",
          description: "你需要極致的擊球音爆與硬朗手感，這幾款線種能榨出你每一分力量。",
          color: "text-red-600",
          bgGradient: "from-red-100 to-rose-200",
          icon: <Sword className="w-12 h-12 text-red-500" />
        };
     }
     if (style.includes('Control')) {
        return {
          title: "控球大師",
          enTitle: "The Artist",
          description: "手感是你唯一的信仰。這些高咬球感的線種，能讓你精準控制每一個網前小球。",
          color: "text-emerald-600",
          bgGradient: "from-emerald-100 to-teal-200",
          icon: <Shield className="w-12 h-12 text-emerald-500" />
        };
     }
     return {
        title: "羽球職人",
        enTitle: "The Specialist",
        description: "你對裝備細節有獨到見解，這些專業的穿線建議將讓你的球技更上一層樓。",
        color: "text-blue-600",
        bgGradient: "from-blue-100 to-cyan-200",
        icon: <Zap className="w-12 h-12 text-blue-500" />
     };
  }

  if (level.includes('Beginner')) {
    return {
      title: "潛力新星",
      enTitle: "The Rising Star",
      description: "你的羽球旅程才剛開始，擁有無限的進步空間。這支球拍將是你覺醒的最佳夥伴！",
      color: "text-yellow-600",
      bgGradient: "from-yellow-100 to-orange-100",
      icon: <Sparkles className="w-12 h-12 text-yellow-500" />
    };
  }
  if (style.includes('Offensive') || weight.includes('3U') || weight.includes('Heavy')) {
    return {
      title: "後場雷神",
      enTitle: "The Thunder",
      description: "你追求一擊必殺的快感。當你起跳殺球時，對手只能祈禱。這支重砲是為了你的絕對力量而生。",
      color: "text-red-600",
      bgGradient: "from-red-100 to-rose-200",
      icon: <Sword className="w-12 h-12 text-red-500" />
    };
  }
  if (style.includes('Speed') || weight.includes('5U') || weight.includes('Super Light')) {
    return {
      title: "網前魔術師",
      enTitle: "The Trickster",
      description: "天下武功，唯快不破。你的平抽快如閃電，網前假動作讓人眼花撩亂，主宰著球場節奏。",
      color: "text-purple-600",
      bgGradient: "from-purple-100 to-fuchsia-200",
      icon: <Zap className="w-12 h-12 text-purple-500" />
    };
  }
  if (style.includes('Defensive') || style.includes('Control')) {
    return {
      title: "絕對防壁",
      enTitle: "The Wall",
      description: "你是讓對手絕望的存在。無論殺球多猛，你總能輕鬆擋回，用極致的防守與控球磨光對手的體力。",
      color: "text-emerald-600",
      bgGradient: "from-emerald-100 to-teal-200",
      icon: <Shield className="w-12 h-12 text-emerald-500" />
    };
  }
  return {
    title: "全能指揮官",
    enTitle: "The Commander",
    description: "攻守兼備，沒有弱點。你像戰場上的指揮官，冷靜分析局勢，用最完美的球路調動全場。",
    color: "text-blue-600",
    bgGradient: "from-blue-100 to-cyan-200",
    icon: <Crown className="w-12 h-12 text-blue-500" />
  };
};

const ArchetypeCard: React.FC<{ data: Archetype }> = ({ data }) => {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] p-8 mb-8 bg-gradient-to-br ${data.bgGradient} border border-white shadow-lg`}>
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/20 rounded-full blur-2xl"></div>
      <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-24 h-24 bg-white/30 rounded-full blur-xl"></div>
      
      <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
        <div className="shrink-0 bg-white p-4 rounded-full shadow-md ring-4 ring-white/50">
           {React.isValidElement(data.icon) 
                 ? React.cloneElement(data.icon as React.ReactElement, { className: `w-12 h-12 ${data.color.replace('text-', 'text-')}` })
                 : data.icon}
        </div>
        
        <div className="flex-1">
          <div className={`text-sm font-bold tracking-widest uppercase mb-1 ${data.color} opacity-70`}>Badminton Archetype</div>
          <h2 className={`text-3xl font-black mb-2 ${data.color} tracking-tight`}>
            {data.title}
          </h2>
          <h3 className={`text-xl font-bold mb-4 ${data.color} opacity-80`} style={{ fontFamily: "'Fredoka', sans-serif" }}>
            {data.enTitle}
          </h3>
          <p className="text-gray-600 font-medium leading-relaxed text-lg bg-white/40 p-4 rounded-xl backdrop-blur-sm">
            {data.description}
          </p>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// HELPER COMPONENTS
// ----------------------------------------------------------------------

const InfoModal: React.FC<{ content: ModalContent | null; onClose: () => void }> = ({ content, onClose }) => {
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl transform transition-all scale-100" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-cyan-800 flex items-center gap-2">
            <Info className="w-5 h-5 text-cyan-500" />
            {content.title}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="text-gray-600 leading-relaxed text-sm whitespace-pre-line">
          {content.content}
        </div>
        <button 
          onClick={onClose}
          className="mt-6 w-full bg-cyan-100 text-cyan-700 py-2 rounded-xl font-bold hover:bg-cyan-200 transition-colors"
        >
          了解了！
        </button>
      </div>
    </div>
  );
};

// Radar Chart Component (Exported for reuse)
export const RadarChart: React.FC<{ stats: RadarStats; color?: string; size?: number }> = ({ stats, color = "#22d3ee", size = 140 }) => {
  const center = size / 2;
  const radius = (size / 2) - (size * 0.18); // Dynamic padding based on size
  const maxVal = 10;
  
  const categories = [
    { label: "進攻", value: stats.offense },
    { label: "防守", value: stats.defense },
    { label: "速度", value: stats.speed },
    { label: "控球", value: stats.control },
    { label: "上手", value: stats.accessibility }
  ];

  const angleStep = (Math.PI * 2) / categories.length;

  const getCoordinates = (value: number, index: number) => {
    const angle = index * angleStep - Math.PI / 2; // Start from top
    const r = (value / maxVal) * radius;
    const x = center + Math.cos(angle) * r;
    const y = center + Math.sin(angle) * r;
    return { x, y };
  };

  const points = categories.map((c, i) => {
    const coords = getCoordinates(c.value, i);
    return `${coords.x},${coords.y}`;
  }).join(" ");

  // Background Webs (levels 2, 4, 6, 8, 10)
  const webs = [2, 4, 6, 8, 10].map(level => {
    return categories.map((_, i) => {
      const coords = getCoordinates(level, i);
      return `${coords.x},${coords.y}`;
    }).join(" ");
  });

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* Background Web */}
          {webs.map((pointsStr, i) => (
             <polygon key={i} points={pointsStr} fill="none" stroke="#e2e8f0" strokeWidth="1" />
          ))}
          {/* Axes */}
          {categories.map((_, i) => {
             const coords = getCoordinates(maxVal, i);
             return <line key={i} x1={center} y1={center} x2={coords.x} y2={coords.y} stroke="#e2e8f0" strokeWidth="1" />;
          })}
          
          {/* Data Polygon */}
          <polygon points={points} fill={color} fillOpacity="0.3" stroke={color} strokeWidth="2" />
          
          {/* Labels */}
          {categories.map((c, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const labelRadius = radius + (size * 0.1);
            const x = center + Math.cos(angle) * labelRadius;
            const y = center + Math.sin(angle) * labelRadius;
            
            return (
              <text 
                key={i} 
                x={x} 
                y={y} 
                textAnchor="middle" 
                dominantBaseline="middle" 
                fontSize={size * 0.09} // Dynamic font size
                fill="#475569" 
                fontWeight="bold"
              >
                {c.label}
              </text>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

// Reusable Strings Component
const StringsCard: React.FC<{ strings: StringRecommendation[]; id?: string; isStatic?: boolean; isSelected?: boolean; onToggle?: () => void }> = ({ strings, id, isStatic = false, isSelected = false, onToggle }) => {
  const containerClasses = isStatic
    ? "bg-white p-8 rounded-[2rem] border border-cyan-100 shadow-sm flex flex-col relative"
    : `bg-white p-6 rounded-2xl border transition-all duration-300 relative cursor-pointer
       ${isSelected ? 'border-cyan-500 shadow-lg ring-2 ring-cyan-200' : 'border-cyan-100 shadow-sm hover:border-cyan-300 hover:shadow-md'}`;

  return (
    <div id={id} className={containerClasses} onClick={!isStatic ? onToggle : undefined}>
      {!isStatic && onToggle && (
        <div data-html2canvas-ignore="true" className={`absolute top-4 right-4 z-10 p-1 rounded-full transition-colors ${isSelected ? 'bg-cyan-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
           {isSelected ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
        </div>
      )}

      {isStatic && (
        <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-t-[2rem]"></div>
      )}

      <div className="flex items-center gap-3 mb-6">
         {!isStatic ? (
            <div className="w-1 h-6 bg-cyan-500 rounded-full"></div>
         ) : null}
         <h3 className={`${isStatic ? 'text-2xl mt-4' : 'text-xl'} font-bold text-gray-800`}>推薦穿線組合</h3>
      </div>
      
      <div className={`grid gap-5 ${isStatic ? (strings.length === 1 ? 'grid-cols-1' : (strings.length === 3 ? 'grid-cols-3' : 'grid-cols-2')) : (strings.length === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 md:grid-cols-3')}`}>
        {strings.map((str, idx) => (
          <div key={idx} className={`${isStatic ? 'p-6 bg-gray-50' : 'p-4 bg-gray-50'} rounded-2xl border border-cyan-100 flex flex-col`}>
             <div className="flex justify-between items-start mb-2">
                <span className="bg-cyan-100 text-cyan-800 text-xs font-bold px-2 py-1 rounded-md">{str.brand}</span>
                <span className={`font-bold text-gray-500 ${isStatic ? 'text-lg' : 'text-sm'}`}>{str.tension}</span>
             </div>
             <h4 className={`${isStatic ? 'text-xl' : 'text-lg'} font-bold text-gray-800 mb-1`}>{str.name}</h4>
             <p className={`text-cyan-600 font-medium mb-3 ${isStatic ? 'text-sm' : 'text-xs'}`}>{str.characteristic}</p>
             <p className={`text-gray-600 leading-snug flex-1 ${isStatic ? 'text-base' : 'text-sm'}`}>{str.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RacketCard: React.FC<{ 
  racket: RacketRecommendation; 
  index: number;
  onShowInfo: (title: string, content: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (r: RacketRecommendation) => void;
  id?: string;
  isStatic?: boolean;
  isSelected?: boolean;
  onToggleSelect?: () => void;
}> = ({ racket, index, onShowInfo, isFavorite, onToggleFavorite, id, isStatic = false, isSelected = false, onToggleSelect }) => {
  const googleSearchUrl = `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(racket.brand + " " + racket.name + " badminton racket")}`;
  
    const containerClasses = isStatic 
    ? "bg-white rounded-[2rem] border border-slate-100 flex flex-col relative"
    : `bg-white rounded-[2rem] overflow-hidden flex flex-col h-full relative transition-all duration-300 
       ${isSelected ? 'border-2 border-cyan-500 shadow-xl ring-4 ring-cyan-50/50 scale-[1.02]' : 'border border-slate-200 shadow-lg hover:shadow-xl hover:scale-[1.01] hover:border-cyan-200'}`;
  
  const animationStyle = isStatic 
    ? {} 
    : { animation: `fadeIn 0.5s ease-out ${index * 0.1}s backwards` };

  return (
    <div 
      id={id}
      className={containerClasses}
      style={isStatic ? { backgroundColor: '#ffffff', ...animationStyle } : animationStyle}
    >
       <div className="h-2 bg-gradient-to-r from-cyan-400 to-blue-500 w-full rounded-t-[2rem]"></div>

      <div className="p-6 sm:p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4 pr-2">
           <div>
              <span className={`inline-block font-extrabold uppercase tracking-wider text-slate-400 mb-1.5 ${isStatic ? 'text-xl' : 'text-xs'}`}>
                {racket.brand}
              </span>
              <h3 className={`${isStatic ? 'text-[44px]' : 'text-2xl sm:text-3xl'} font-black text-slate-800 tracking-tight leading-none mb-1`}>
                {racket.name}
              </h3>
              <p className={`${isStatic ? 'text-[28px] mt-2' : 'text-xs sm:text-sm'} text-cyan-600 font-bold uppercase tracking-wide`}>{racket.series} SERIES</p>
           </div>
           
           <div className="flex gap-2 items-center" data-html2canvas-ignore="true">
             {/* Checkbox for Gear Bag Selection (Integrated into header) */}
             {!isStatic && onToggleSelect && (
                <button 
                  onClick={(e) => { e.stopPropagation(); onToggleSelect(); }}
                  className={`p-2 rounded-full transition-colors ${isSelected ? 'bg-cyan-500 text-white shadow-sm' : 'bg-gray-100 text-gray-400 hover:text-cyan-500'}`}
                  title={isSelected ? "取消選取" : "選取"}
                >
                   {isSelected ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                </button>
             )}

             {!isStatic && (
               <>
                 <button
                    onClick={() => onToggleFavorite(racket)}
                    className={`p-2 rounded-full transition-colors ${isFavorite ? 'bg-pink-50 text-pink-500' : 'text-gray-300 hover:text-pink-400 hover:bg-pink-50'}`}
                    title={isFavorite ? "移除收藏" : "加入裝備袋"}
                 >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-pink-500' : ''}`} />
                 </button>

                 <a 
                    href={googleSearchUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-cyan-500 transition-colors p-2 rounded-full hover:bg-cyan-50"
                    title="在 Google 搜尋此球拍"
                 >
                    <Search className="w-5 h-5" />
                 </a>
               </>
             )}
           </div>
        </div>

        {racket.famousPlayers && racket.famousPlayers.length > 0 && (
          <div className={`mb-3 flex items-start gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-100 ${isStatic ? 'p-4' : 'p-2'}`}>
            <div className={`bg-amber-100 rounded-full shrink-0 ${isStatic ? 'p-2' : 'p-1'}`}>
               <Trophy className={`text-amber-600 ${isStatic ? 'w-8 h-8' : 'w-4 h-4'}`} />
            </div>
            <div>
              <div className={`${isStatic ? 'text-[18px]' : 'text-[10px]'} font-bold text-amber-600 uppercase tracking-wider`}>Champion's Choice</div>
              <div className={`${isStatic ? 'text-[26px] mt-1' : 'text-xs'} font-bold text-gray-700`}>
                 {racket.famousPlayers.join(", ")}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-2">
            <div className={`${isStatic ? 'text-[32px] px-6 py-2 mt-4' : 'text-lg px-3 py-1'} font-bold text-cyan-600 bg-cyan-50/50 rounded-lg`}>
                {racket.priceRange}
            </div>
        </div>

        <div className="flex justify-center -mt-2 mb-4 pointer-events-none">
          <RadarChart stats={racket.radarStats} size={isStatic ? 340 : 140} />
        </div>

        {/* --- NEW VISUAL BARS START --- */}
        <div 
          className={`${isStatic ? 'mb-6 p-5' : 'mb-4 p-3'} bg-gray-50/50 rounded-xl border border-gray-100 cursor-pointer hover:bg-cyan-50 hover:border-cyan-200 transition-colors`}
          onClick={() => !isStatic && onShowInfo(EXPLANATIONS.stiffness.title, EXPLANATIONS.stiffness.content)}
        >
          <StiffnessBar value={racket.stiffness} isStatic={isStatic} />
          <BalanceBar value={racket.balance} isStatic={isStatic} />
        </div>
        {/* --- NEW VISUAL BARS END --- */}

        {/* Simplified Specs Text (Weight still needs text as it's not a bar) */}
        <div 
           className={`${isStatic ? 'mb-6 py-4' : 'mb-4'} bg-gray-50 p-2 rounded-xl border border-gray-100 text-left group ${!isStatic ? 'cursor-pointer hover:bg-cyan-50 hover:border-cyan-200 transition-colors' : ''}`}
           onClick={() => !isStatic && onShowInfo(EXPLANATIONS.weight.title, EXPLANATIONS.weight.content)}
        >
             <span className={`text-gray-400 ${isStatic ? 'text-[18px]' : 'text-xs'} block mb-0.5 flex items-center gap-1 ${!isStatic ? 'group-hover:text-cyan-500' : ''}`}>
               重量 (Weight) { !isStatic && <Info className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" /> }
             </span>
             <span className={`font-semibold text-gray-700 ${isStatic ? 'text-[24px]' : ''}`}>{racket.weight}</span>
        </div>

        <div className={`${isStatic ? 'mb-6 p-4 border-[2px]' : 'mb-4 border'} bg-yellow-50 p-3 rounded-xl border-yellow-100 relative`}>
          <div className={`absolute ${isStatic ? '-top-4 -left-4 p-2' : '-top-2 -left-2 p-1'} bg-yellow-400 text-white rounded-full shadow-sm`}>
             <Star className={isStatic ? 'w-6 h-6' : 'w-3 h-3'} />
          </div>
          <p className={`${isStatic ? 'text-[24px] pl-4 pt-2' : 'text-sm pl-2 pt-1'} text-yellow-800 leading-relaxed`}>
            {racket.reason}
          </p>
        </div>

        <div className="mt-auto">
           <RacketFeatureVisualizer features={racket.features} isStatic={isStatic} onShowInfo={onShowInfo} />
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// EXPORT LAYOUT
// ----------------------------------------------------------------------

const ResultsExportLayout: React.FC<{
  rackets: RacketRecommendation[];
  strings: StringRecommendation[];
  archetype: Archetype; 
  isSingleResult: boolean; // Note: isSingleResult means exactly 1 racket result
}> = ({ rackets, strings, archetype, isSingleResult }) => {
  // We specify width and responsive grids
  let containerWidth = '1600px'; 
  let colsClass = 'grid-cols-2'; // Default to 2 for 2x2 presentation

  if (isSingleResult || rackets.length === 1) {
    containerWidth = '1200px';
    colsClass = 'grid-cols-1 w-5/6 mx-auto'; // Slightly narrower to prevent stretching
  } else if (rackets.length >= 2) {
    // For 2, 3, or 4 rackets, use a 2-column grid (which makes 2x2 for 4)
    containerWidth = '1600px';
    colsClass = 'grid-cols-2';
  }

  if (rackets.length === 0 && strings.length > 0) {
    containerWidth = '1400px';
  }

  // Determine strings columns
  let stringColsClass = 'grid-cols-2';
  if (strings.length === 1) {
    stringColsClass = 'grid-cols-1 w-2/3 mx-auto';
  } else if (strings.length === 3) {
    stringColsClass = 'grid-cols-3';
  } else {
    // 2 or 4+ strings
    stringColsClass = 'grid-cols-2';
  }

  return (
    <div 
      id="image-export-container" 
      className="font-sans relative flex flex-col text-gray-900 bg-cyan-50/50"
      style={{ 
        width: containerWidth, 
        padding: '60px', 
        position: 'absolute',
        top: 0,
        left: '-9999px',
        zIndex: -1,
        background: 'linear-gradient(to bottom right, #ECFEFF, #EFF6FF)' 
      }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-8 pb-6 border-b-2 border-cyan-200/50">
        <div className="flex flex-col justify-center">
           <div className="flex items-center gap-4 mb-2">
                <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="drop-shadow-sm">
                  <path d="M50 85C50 85 30 55 30 40C30 25 35 15 50 15C65 15 70 25 70 40C70 55 50 85 50 85Z" fill="white" stroke="#22D3EE" strokeWidth="3"/>
                  <path d="M30 40L70 40" stroke="#22D3EE" strokeWidth="2"/>
                  <path d="M50 85C50 90 45 95 50 95C55 95 50 90 50 85Z" fill="#0E7490"/>
                </svg>
                <h1 className="text-[54px] font-bold text-cyan-900 tracking-tight">Q-Badminton</h1>
           </div>
          <p className="text-cyan-700 text-[28px] font-medium ml-2 pl-1">AI 智能羽球{strings.length > 0 && rackets.length === 0 ? '線' : '裝備'}分析報告</p>
        </div>
        
        <div className={`flex items-center gap-6 px-10 py-4 rounded-[2rem] bg-gradient-to-br ${archetype.bgGradient} border border-white shadow-sm`}>
           <div className="text-right">
              <div className={`text-[16px] font-bold tracking-widest uppercase mb-0.5 ${archetype.color} opacity-70`}>Badminton Archetype</div>
              <div className={`text-[44px] font-black ${archetype.color} tracking-tight`}>{archetype.title}</div>
              <div className={`text-[24px] font-bold ${archetype.color} opacity-80`} style={{ fontFamily: "'Fredoka', sans-serif" }}>{archetype.enTitle}</div>
           </div>
           <div className="w-[100px] h-[100px] bg-white/60 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 shadow-inner">
               {React.isValidElement(archetype.icon) 
                 ? React.cloneElement(archetype.icon as React.ReactElement, { className: `w-[60px] h-[60px] ${archetype.color.replace('text-', 'text-')}` })
                 : archetype.icon}
           </div>
        </div>
      </div>

      {/* String Recommendations Section */}
      {strings && strings.length > 0 && (
          <div className="mb-12">
             <div className="flex items-center gap-4 mb-6">
                <div className="w-2 h-10 bg-cyan-500 rounded-full"></div>
                <h3 className="text-[40px] font-bold text-gray-800">推薦穿線組合</h3>
             </div>
             <div className={`grid gap-8 ${stringColsClass}`}>
                {strings.map((str, idx) => (
                  <div key={idx} className="bg-white p-8 rounded-[2rem] border border-cyan-100 shadow-sm flex flex-col h-full" style={{backgroundColor: '#ffffff'}}>
                     <div className="flex justify-between items-start mb-4">
                        <span className="bg-cyan-100 text-cyan-800 text-[24px] font-bold px-4 py-2 rounded-xl">{str.brand}</span>
                        <span className="text-[28px] font-bold text-gray-500">{str.tension}</span>
                     </div>
                     <h4 className="text-[36px] font-bold text-gray-800 mb-3">{str.name}</h4>
                     <p className="text-[26px] text-cyan-600 font-bold mb-6">{str.characteristic}</p>
                     <p className="text-[24px] text-gray-600 leading-relaxed flex-1 bg-gray-50 p-6 rounded-2xl">{str.reason}</p>
                  </div>
                ))}
             </div>
          </div>
      )}

      {/* Racket Recommendations Section */}
      {rackets && rackets.length > 0 && (
      <div className="flex-1">
         <div className="flex items-center gap-4 mb-8">
            <div className="w-2 h-10 bg-cyan-500 rounded-full"></div>
            <h3 className="text-[40px] font-bold text-gray-800">嚴選推薦球拍</h3>
         </div>
         <div className={`grid gap-10 ${colsClass}`}>
            {rackets.map((r, i) => (
               <div key={i} className="h-full">
                 <RacketCard 
                   racket={r} 
                   index={i} 
                   onShowInfo={() => {}} 
                   isFavorite={false}
                   onToggleFavorite={() => {}}
                   isStatic={true} 
                 />
               </div>
            ))}
         </div>
      </div>
      )}

      {/* Footer */}
      <div className="mt-12 pt-8 border-t border-gray-200 flex justify-between items-center text-gray-400">
         <span className="text-[24px] font-bold text-cyan-800/40">Generated by Q-Badminton AI</span>
         <span className="text-[40px] font-bold text-cyan-800/40" style={{fontFamily: "'Dancing Script', cursive"}}>Design by kunta</span>
      </div>
    </div>
  );
};

const Results: React.FC<ResultsProps> = ({ recommendations, stringRecommendations, savedRackets, preferences, onToggleFavorite, onRestart }) => {
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const isSingleResult = recommendations.length === 1;
  const isStringOnly = recommendations.length === 0 && stringRecommendations.length > 0;
  const archetype = getArchetype(preferences);

  const handleShowInfo = (title: string, content: string) => {
    setModalContent({ title, content });
  };

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedIds(newSet);
  };

  const selectAll = () => {
    const newSet = new Set<string>();
    newSet.add('strings');
    recommendations.forEach((_, i) => newSet.add(`racket-${i}`));
    setSelectedIds(newSet);
  };

  const deselectAll = () => {
    setSelectedIds(new Set());
  };

  const handleDownloadSelected = async () => {
    if (selectedIds.size === 0) {
      alert("請至少選擇一個項目！");
      return;
    }

    setIsGenerating(true);
    setLoadingText("準備中...");
    
    await new Promise(resolve => setTimeout(resolve, 300)); 

    try {
      const ids = Array.from(selectedIds);
      let count = 0;

      for (const id of ids) {
        count++;
        setLoadingText(`下載中 (${count}/${ids.length})...`);

        const elementId = id === 'strings' ? 'ui-strings' : `ui-${id}`;
        const element = document.getElementById(elementId);
        
        if (element) {
          const canvas = await html2canvas(element, { 
            scale: 2, 
            backgroundColor: '#ECFEFF', 
            useCORS: true, 
            logging: false 
          }) as HTMLCanvasElement;
          
          const link = document.createElement('a');
          link.href = canvas.toDataURL("image/png");
          
          let fileName = "";
          if (id === 'strings') {
             fileName = "球線.png";
          } else {
             const index = parseInt((id as string).split('-')[1]);
             const r = recommendations[index];
             if (r) {
                 // Replace only invalid characters for filenames
                 const cleanName = r.name.replace(/[/\\?%*:|"<>]/g, '-');
                 fileName = `${cleanName}.png`;
             } else {
                 fileName = `Racket_${index}.png`;
             }
          }
          
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          if (ids.length > 1) {
            await new Promise(resolve => setTimeout(resolve, 500));
          }
        }
      }

    } catch (error) {
      console.error("Export failed", error);
      alert("生成失敗，請稍後再試。");
    } finally {
      setIsGenerating(false);
      setLoadingText("");
    }
  };

  const generateFullReport = async () => {
    setIsGenerating(true);
    setLoadingText("生成完整報告...");
    await new Promise(resolve => setTimeout(resolve, 300));

    const element = document.getElementById('image-export-container');
    if (!element) { setIsGenerating(false); return; }

    try {
      const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ECFEFF', useCORS: true }) as HTMLCanvasElement;
      const link = document.createElement('a');
      link.href = canvas.toDataURL("image/png");
      
      let fileName = `${archetype.title}.png`;
      if (recommendations && recommendations.length > 0) {
        if (recommendations.length === 1) {
          fileName = `${recommendations[0].name.replace(/[/\\?%*:|"<>]/g, '-')}.png`;
        } else {
          fileName = `球拍比較_${recommendations.map(r => r.name.replace(/[/\\?%*:|"<>]/g, '-')).join('_vs_')}.png`;
          // Truncate if too long
          if (fileName.length > 200) fileName = `球拍比較_${archetype.title}.png`;
        }
      }
      
      link.download = fileName;
      link.click();
    } catch (error) {
      console.error(error);
      alert("生成失敗");
    } finally {
      setIsGenerating(false);
      setLoadingText("");
    }
  };

  return (
    <div id="results-main-container" className="min-h-screen p-4 pb-20 max-w-6xl mx-auto relative">
      <ResultsExportLayout 
          rackets={recommendations} 
          strings={stringRecommendations} 
          archetype={archetype} 
          isSingleResult={isSingleResult} 
      />
      <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] mb-10 border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] relative overflow-hidden">
        {/* Subtle decorative background matching the app's theme */}
        <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] bg-gradient-to-tr from-cyan-200 to-blue-300 opacity-20 rounded-full blur-[60px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[250px] h-[250px] bg-gradient-to-bl from-indigo-200 to-purple-300 opacity-20 rounded-full blur-[60px]"></div>
        
        <div className="text-center mb-8 relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-cyan-50 rounded-2xl mb-4 text-cyan-500">
             <Trophy className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-3 tracking-tight">
            {isSingleResult ? '分析結果' : '裝備解析完成！'}
          </h2>
          <p className="text-slate-500 text-sm sm:text-base font-medium max-w-xl mx-auto">
            {isStringOnly ? '根據你的需求，這是專屬於你的球線指南' : (isSingleResult ? '這是你查詢的球拍詳細資料' : '根據你的打法特質，這是最適合你的武器清單')}
          </p>
        </div>

        {!isSingleResult && (
           <div className="max-w-2xl mx-auto relative z-10">
             <ArchetypeCard data={archetype} />
           </div>
        )}

        <div data-html2canvas-ignore="true" className="flex flex-col items-center gap-4 bg-white/80 p-5 rounded-2xl border border-cyan-200 shadow-sm max-w-2xl mx-auto relative z-10">
           <div className="flex w-full justify-between items-center border-b border-cyan-100 pb-3 mb-1">
              <span className="font-bold text-cyan-800 flex items-center gap-2">
                 <CheckSquare className="w-5 h-5 text-cyan-500" />
                 選擇下載項目 ({selectedIds.size})
              </span>
              <div className="flex gap-2">
                 <button onClick={selectAll} className="text-sm px-3 py-1.5 bg-cyan-100/80 text-cyan-700 rounded-lg hover:bg-cyan-200 transition font-medium">全選</button>
                 <button onClick={deselectAll} className="text-sm px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition font-medium">取消全選</button>
              </div>
           </div>
           
           <div className="flex flex-wrap gap-3 justify-center w-full">
              <button 
                onClick={handleDownloadSelected}
                disabled={isGenerating || selectedIds.size === 0}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:scale-100"
              >
                {isGenerating && selectedIds.size > 0 ? <Loader2 className="w-5 h-5 animate-spin" /> : <ImageIcon className="w-5 h-5" />}
                {isGenerating && selectedIds.size > 0 ? loadingText : (selectedIds.size > 1 ? "批次下載選取項目" : "下載選取項目")}
              </button>

              <button 
                onClick={generateFullReport}
                disabled={isGenerating}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-white border-2 border-cyan-500 text-cyan-600 px-6 py-3 rounded-xl font-bold hover:bg-cyan-50 hover:shadow-md transition-all disabled:opacity-50"
              >
                {isGenerating && selectedIds.size === 0 ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileArchive className="w-5 h-5" />}
                {isGenerating && selectedIds.size === 0 ? loadingText : "下載完整圖文報告"}
              </button>
           </div>
        </div>

        {stringRecommendations && stringRecommendations.length > 0 && (
          <div className="mt-8 mb-4 max-w-4xl mx-auto relative z-10">
             <StringsCard 
                id="ui-strings"
                strings={stringRecommendations} 
                isSelected={selectedIds.has('strings')}
                onToggle={() => toggleSelection('strings')}
             />
          </div>
        )}
      </div>

      {!isStringOnly && (
      <div className={`grid gap-8 px-2 ${
        isSingleResult ? 'grid-cols-1 max-w-md mx-auto' : 
        recommendations.length === 3 ? 'grid-cols-1 md:grid-cols-3' : 
        recommendations.length === 4 ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' :
        'grid-cols-1 md:grid-cols-2'
      }`}>
        {recommendations.map((racket, index) => {
          const isFav = savedRackets.some(saved => saved.name === racket.name && saved.brand === racket.brand);
          const rId = `racket-${index}`;
          const isSelected = selectedIds.has(rId);
          
          return (
            <RacketCard 
              key={index} 
              id={`ui-${rId}`}
              racket={racket} 
              index={index} 
              onShowInfo={handleShowInfo}
              isFavorite={isFav}
              onToggleFavorite={onToggleFavorite}
              isSelected={isSelected}
              onToggleSelect={() => toggleSelection(rId)}
            />
          );
        })}
      </div>
      )}

      <div data-html2canvas-ignore="true" className="flex justify-center mt-12 mb-8">
        <button
          onClick={onRestart}
          className="flex items-center gap-2 bg-white border-2 border-cyan-400 text-cyan-600 px-8 py-4 rounded-full font-bold hover:bg-cyan-50 transition-all hover:shadow-md hover:scale-105"
        >
          <RefreshCw className="w-5 h-5" />
          {isSingleResult ? '回首頁' : '重新測驗'}
        </button>
      </div>

      <InfoModal content={modalContent} onClose={() => setModalContent(null)} />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Results;