import React, { useState, useCallback, useEffect } from 'react';
import Intro from './components/Intro';
import Quiz from './components/Quiz';
import Loading from './components/Loading';
import Results from './components/Results';
import Search from './components/Search';
import GearBag from './components/GearBag';
import Comparison from './components/Comparison';
import StringCompareInput from './components/StringCompareInput';
import StringCompareResults from './components/StringCompareResults';
import { QUESTIONS, STRING_QUESTIONS } from './constants';
import { AppState, UserPreferences, RacketRecommendation, StringRecommendation, ComparisonAnalysis, StringComparisonAnalysis, StringCompareItem } from './types';
import { getRacketRecommendations, getStringRecommendations, searchRacket, identifyRacketFromImage, compareRackets, findSimilarRackets, findPlayerRackets, compareStrings } from './services/geminiService';
import { AlertCircle, Search as SearchIcon, Home } from 'lucide-react';

const STORAGE_KEY = 'badminton_app_state';
const FAVORITES_KEY = 'badminton_gear_bag';

interface PersistedState {
  preferences: UserPreferences;
  currentQuestionIndex: number;
  appState: AppState;
}

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INTRO);
  const [previousState, setPreviousState] = useState<AppState>(AppState.INTRO);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [preferences, setPreferences] = useState<UserPreferences>({});
  const [recommendations, setRecommendations] = useState<RacketRecommendation[]>([]);
  const [stringRecommendations, setStringRecommendations] = useState<StringRecommendation[]>([]);
  
  // State for Comparison
  const [comparisonRackets, setComparisonRackets] = useState<[RacketRecommendation, RacketRecommendation] | null>(null);
  const [comparisonAnalysis, setComparisonAnalysis] = useState<ComparisonAnalysis | null>(null);
  const [stringCompareAnalysis, setStringCompareAnalysis] = useState<StringComparisonAnalysis | null>(null);

  // Robust Lazy Initialization for savedRackets
  const [savedRackets, setSavedRackets] = useState<RacketRecommendation[]>(() => {
    try {
      if (typeof window !== 'undefined') {
        const saved = localStorage.getItem(FAVORITES_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          return Array.isArray(parsed) ? parsed : [];
        }
      }
      return [];
    } catch (e) {
      console.error("Failed to load favorites from localStorage", e);
      return [];
    }
  });

  const [errorMsg, setErrorMsg] = useState<string>('');
  const [isInitialized, setIsInitialized] = useState(false);

  // Load App State (Quiz Progress) from local storage on mount
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsed: PersistedState = JSON.parse(savedState);
        if (parsed.appState === AppState.QUIZ || parsed.appState === AppState.STRING_QUIZ) {
          setPreferences(parsed.preferences);
          setCurrentQuestionIndex(parsed.currentQuestionIndex);
          setAppState(parsed.appState);
        }
      } catch (e) {
        console.error("Failed to parse saved state", e);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsInitialized(true);
  }, []);

  // Save Quiz State
  useEffect(() => {
    if (!isInitialized) return;
    
    if (appState === AppState.QUIZ || appState === AppState.STRING_QUIZ) {
      const stateToSave: PersistedState = {
        preferences,
        currentQuestionIndex,
        appState
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } else if (appState === AppState.INTRO) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [appState, currentQuestionIndex, preferences, isInitialized]);

  // Save Favorites whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(savedRackets));
    } catch (e) {
      console.error("Failed to save favorites to localStorage", e);
    }
  }, [savedRackets]);

  const handleStart = () => {
    setAppState(AppState.QUIZ);
    setCurrentQuestionIndex(0);
    setPreferences({});
    setErrorMsg('');
  };

  const handleStringMode = () => {
    setAppState(AppState.STRING_QUIZ);
    setCurrentQuestionIndex(0);
    setPreferences({});
    setErrorMsg('');
  };

  const handleSearchMode = () => {
    setAppState(AppState.SEARCH_INPUT);
    setPreferences({}); // Clear preferences for search mode
    setErrorMsg('');
  };

  const handleSimilarMode = () => {
    setAppState(AppState.SIMILAR_INPUT);
    setPreferences({});
    setErrorMsg('');
  };

  const handlePlayerMode = () => {
    setAppState(AppState.PLAYER_INPUT);
    setPreferences({});
    setErrorMsg('');
  };

  const handleStringCompareMode = () => {
    setAppState(AppState.STRING_COMPARE_INPUT);
    setPreferences({});
    setErrorMsg('');
  };

  const handleGearBagMode = () => {
    setAppState(AppState.GEAR_BAG);
  };

  const handleSearchQuery = async (brand: string, query: string) => {
    setPreviousState(AppState.SEARCH_INPUT);
    setAppState(AppState.LOADING);
    try {
      const results = await searchRacket(brand, query);
      setRecommendations(results.rackets);
      setStringRecommendations(results.strings);
      setAppState(AppState.RESULTS);
    } catch (error: any) {
      console.error("Failed to search racket", error);
      if (error.message === 'NOT_FOUND' || error.message.includes('NOT_FOUND')) {
        setErrorMsg("找不到這支球拍的資料。請確認型號是否正確，或者該型號過於冷門 AI 無法確認。");
      } else {
        setErrorMsg("搜尋發生錯誤，請稍後再試。");
      }
      setAppState(AppState.ERROR);
    }
  };

  const handleSimilarSearchQuery = async (brand: string, query: string) => {
    setPreviousState(AppState.SIMILAR_INPUT);
    setAppState(AppState.LOADING);
    try {
      const results = await findSimilarRackets(brand, query);
      setRecommendations(results.rackets);
      setStringRecommendations(results.strings);
      setAppState(AppState.RESULTS);
    } catch (error: any) {
      console.error("Failed to find similar rackets", error);
      if (error.message === 'NOT_FOUND' || error.message.includes('NOT_FOUND')) {
        setErrorMsg("找不到這支球拍或無法找出相似球拍，請確認品牌與型號是否正確。");
      } else {
        setErrorMsg("推薦發生錯誤，請稍後再試。");
      }
      setAppState(AppState.ERROR);
    }
  };

  const handlePlayerSearchQuery = async (brand: string, query: string) => {
    // Brand is ignored for player search
    setPreviousState(AppState.PLAYER_INPUT);
    setAppState(AppState.LOADING);
    try {
      const results = await findPlayerRackets(query);
      setRecommendations(results.rackets);
      setStringRecommendations(results.strings);
      setAppState(AppState.RESULTS);
    } catch (error: any) {
      console.error("Failed to find player rackets", error);
      if (error.message === 'NOT_FOUND' || error.message.includes('NOT_FOUND')) {
        setErrorMsg("找不到這位選手的相關用拍資訊，請確認名稱是否正確。");
      } else {
        setErrorMsg("搜尋發生錯誤，請稍後再試。");
      }
      setAppState(AppState.ERROR);
    }
  };

  const handleImageSearch = async (base64: string, mimeType: string) => {
    setPreviousState(AppState.SEARCH_INPUT);
    setAppState(AppState.LOADING);
    try {
      const results = await identifyRacketFromImage(base64, mimeType);
      setRecommendations(results.rackets);
      setStringRecommendations(results.strings);
      setAppState(AppState.RESULTS);
    } catch (error: any) {
       console.error("Failed to identify racket", error);
       if (error.message === 'NOT_FOUND' || error.message.includes('NOT_FOUND')) {
          setErrorMsg("無法辨識圖片中的羽球拍。請確認照片清晰可見（包含 Logo 或型號），且該物品確實為羽球拍。");
       } else {
          setErrorMsg("圖片辨識發生錯誤，請稍後再試。");
       }
       setAppState(AppState.ERROR);
    }
  };

  const handleCompare = async (r1: RacketRecommendation, r2: RacketRecommendation) => {
      setPreviousState(AppState.GEAR_BAG);
      setAppState(AppState.LOADING);
      try {
          const analysis = await compareRackets(r1, r2);
          setComparisonRackets([r1, r2]);
          setComparisonAnalysis(analysis);
          setAppState(AppState.COMPARE);
      } catch (error) {
          console.error("Failed to compare rackets", error);
          setErrorMsg("分析比較失敗，請稍後再試。");
          setAppState(AppState.ERROR);
      }
  };

  const handleCompareStrings = async (strings: StringCompareItem[]) => {
      setPreviousState(AppState.STRING_COMPARE_INPUT);
      setAppState(AppState.LOADING);
      try {
          const analysis = await compareStrings(strings);
          setStringCompareAnalysis(analysis);
          setAppState(AppState.STRING_COMPARE_RESULTS);
      } catch (error) {
          console.error("Failed to compare strings", error);
          setErrorMsg("分析比較失敗，請稍後再試。");
          setAppState(AppState.ERROR);
      }
  };

  const handleAnswer = useCallback(async (value: string) => {
    // Determine which set of questions we are using
    const activeQuestions = appState === AppState.STRING_QUIZ ? STRING_QUESTIONS : QUESTIONS;
    
    // Save answer
    const currentQuestion = activeQuestions[currentQuestionIndex];
    const newPreferences = { ...preferences, [currentQuestion.id]: value };
    setPreferences(newPreferences);

    // Navigate or Finish
    if (currentQuestionIndex < activeQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      // Quiz finished
      setPreviousState(appState);
      setAppState(AppState.LOADING);
      localStorage.removeItem(STORAGE_KEY); 
      
      try {
        if (appState === AppState.STRING_QUIZ) {
          const results = await getStringRecommendations(newPreferences);
          setRecommendations(results.rackets); // Should be empty
          setStringRecommendations(results.strings);
        } else {
          const results = await getRacketRecommendations(newPreferences);
          setRecommendations(results.rackets);
          setStringRecommendations(results.strings);
        }
        setAppState(AppState.RESULTS);
      } catch (error) {
        console.error("Failed to get recommendations", error);
        setErrorMsg("哎呀！AI 似乎打瞌睡了，請稍後再試一次。");
        setAppState(AppState.ERROR);
      }
    }
  }, [currentQuestionIndex, preferences, appState]);

  const handleBack = () => {
    if (appState === AppState.LOADING) {
      // Cancel loading and go back to previous state
      setAppState(previousState);
      return;
    }

    if (appState === AppState.SEARCH_INPUT || appState === AppState.SIMILAR_INPUT || appState === AppState.PLAYER_INPUT || appState === AppState.GEAR_BAG || appState === AppState.STRING_COMPARE_INPUT) {
      setAppState(AppState.INTRO);
    } else if (appState === AppState.COMPARE) {
      setAppState(AppState.GEAR_BAG);
    } else if (appState === AppState.STRING_COMPARE_RESULTS) {
      setAppState(AppState.STRING_COMPARE_INPUT);
    } else if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else {
      setAppState(AppState.INTRO);
    }
  };

  const handleRestart = () => {
    localStorage.removeItem(STORAGE_KEY);
    setAppState(AppState.INTRO);
  };

  const toggleFavorite = (racket: RacketRecommendation) => {
    setSavedRackets(prev => {
      const exists = prev.some(r => r.name === racket.name && r.brand === racket.brand);
      if (exists) {
        return prev.filter(r => !(r.name === racket.name && r.brand === racket.brand));
      } else {
        return [...prev, racket];
      }
    });
  };

  if (!isInitialized) return null;

  // Determine active questions for rendering Quiz component
  const activeQuestions = appState === AppState.STRING_QUIZ ? STRING_QUESTIONS : QUESTIONS;

  const renderContent = () => {
    switch (appState) {
      case AppState.INTRO:
        return (
          <Intro 
            onStart={handleStart} 
            onStringMode={handleStringMode}
            onSearchMode={handleSearchMode} 
            onSimilarMode={handleSimilarMode}
            onPlayerMode={handlePlayerMode}
            onStringCompareMode={handleStringCompareMode}
            onGearBagMode={handleGearBagMode}
          />
        );
      
      case AppState.SIMILAR_INPUT:
        return (
          <Search 
            onSearch={handleSimilarSearchQuery} 
            onBack={handleBack} 
            isSimilarMode={true}
            savedRackets={savedRackets}
          />
        );

      case AppState.PLAYER_INPUT:
        return (
          <Search 
            onSearch={handlePlayerSearchQuery} 
            onBack={handleBack} 
            isPlayerMode={true}
          />
        );

      case AppState.SEARCH_INPUT:
        return (
          <Search 
            onSearch={handleSearchQuery} 
            onImageSearch={handleImageSearch}
            onBack={handleBack} 
          />
        );

      case AppState.STRING_COMPARE_INPUT:
        return (
          <StringCompareInput 
            onCompare={handleCompareStrings}
            onBack={handleBack}
          />
        );

      case AppState.STRING_COMPARE_RESULTS:
        if (!stringCompareAnalysis) return null;
        return (
          <StringCompareResults 
            analysis={stringCompareAnalysis}
            onBack={handleBack}
            onHome={handleRestart}
          />
        );
      
      case AppState.GEAR_BAG:
        return (
          <GearBag 
            savedRackets={savedRackets} 
            onToggleFavorite={toggleFavorite} 
            onCompare={handleCompare}
            onBack={handleBack} 
          />
        );

      case AppState.COMPARE:
          if (!comparisonRackets || !comparisonAnalysis) return null;
          return (
              <Comparison 
                rackets={comparisonRackets}
                analysis={comparisonAnalysis}
                onBack={handleBack}
                onHome={handleRestart}
              />
          );
      
      case AppState.QUIZ:
      case AppState.STRING_QUIZ:
        return (
          <Quiz
            question={activeQuestions[currentQuestionIndex]}
            currentStep={currentQuestionIndex}
            totalSteps={activeQuestions.length}
            onAnswer={handleAnswer}
            onBack={handleBack}
            onHome={handleRestart} // Pass handleRestart as onHome
          />
        );

      case AppState.LOADING:
        return <Loading onBack={handleBack} />;

      case AppState.RESULTS:
        return (
          <Results 
            recommendations={recommendations} 
            stringRecommendations={stringRecommendations}
            savedRackets={savedRackets}
            preferences={preferences} // Pass preferences for Archetype calculation
            onToggleFavorite={toggleFavorite}
            onRestart={handleRestart} 
          />
        );

      case AppState.ERROR:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
            <div className="bg-white/90 backdrop-blur-sm p-8 rounded-[2rem] border-2 border-red-100 shadow-xl max-w-md w-full animate-float">
               <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                 <AlertCircle className="w-10 h-10 text-red-500" />
               </div>
               <h3 className="text-2xl font-bold text-gray-800 mb-3">搜尋不到結果</h3>
               <p className="text-gray-600 mb-8 font-medium leading-relaxed">
                 {errorMsg}
               </p>
               <div className="flex flex-col gap-3">
                 <button 
                   onClick={handleSearchMode}
                   className="w-full py-3 bg-cyan-500 text-white rounded-xl font-bold hover:bg-cyan-600 shadow-lg hover:shadow-cyan-200/50 transition-all active:scale-95 flex items-center justify-center gap-2"
                 >
                   <SearchIcon className="w-5 h-5" />
                   重新搜尋
                 </button>
                 <button 
                   onClick={handleRestart}
                   className="w-full py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                 >
                   <Home className="w-5 h-5" />
                   回首頁
                 </button>
               </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-cyan-50/50 text-gray-800 selection:bg-cyan-200 selection:text-cyan-900 font-sans relative">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-200/30 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>
      
      {renderContent()}

      <div className="fixed bottom-3 right-4 z-50 pointer-events-none select-none opacity-50 mix-blend-multiply">
        <span style={{ fontFamily: "'Dancing Script', cursive" }} className="text-2xl font-bold text-cyan-800">
          Design by kunta
        </span>
      </div>
    </div>
  );
};

export default App;