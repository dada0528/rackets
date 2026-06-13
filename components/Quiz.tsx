import React, { useState, useEffect } from 'react';
import { Question, Option } from '../types';
import { ArrowLeft, Check, X, Home } from 'lucide-react';

interface QuizProps {
  question: Question;
  currentStep: number;
  totalSteps: number;
  onAnswer: (value: string) => void;
  onBack: () => void;
  onHome: () => void; // Added onHome prop
}

// Visual Aid Component for Balance (See-saw)
const BalanceVisual: React.FC<{ hoveredValue: string | null }> = ({ hoveredValue }) => {
  // Determine tilt angle based on hovered option
  let tilt = 0; // Degrees
  let scaleHead = 1;
  let text = "平衡點";
  
  if (hoveredValue) {
    if (hoveredValue.includes("5U (Super Light)") || hoveredValue.includes("Head Light")) { 
       // Placeholder logic
    }
  }

  // Implementation for Stiffness Visual
  return null; 
};

const StiffnessVisual: React.FC<{ hoveredValue: string | null }> = ({ hoveredValue }) => {
  // Base path for a straight shaft
  // M 10,90 Q 50,90 90,10  (start bottom left, curve to top right)
  
  let curveControlX = 50; // Straight line roughly
  let description = "中管形變模擬";
  let shaftColor = "#cbd5e1"; // gray-300
  
  if (hoveredValue) {
    if (hoveredValue === 'Flexible') {
      curveControlX = 90; // Large bend
      description = "軟：形變大，好借力";
      shaftColor = "#22d3ee"; // cyan
    } else if (hoveredValue === 'Medium') {
      curveControlX = 65;
      description = "適中：穩定平衡";
      shaftColor = "#38bdf8"; 
    } else if (hoveredValue === 'Stiff') {
      curveControlX = 55; // Almost straight
      description = "硬：指向精準";
      shaftColor = "#0ea5e9";
    } else if (hoveredValue === 'Extra Stiff') {
      curveControlX = 50; // Perfectly straight
      description = "極硬：力量直接";
      shaftColor = "#0369a1";
    }
  }

  return (
    <div className="h-32 w-full flex flex-col items-center justify-center mb-4 transition-all duration-300 bg-white/50 rounded-2xl border border-cyan-100 p-2">
      <div className="relative w-40 h-24">
        <svg width="100%" height="100%" viewBox="0 0 100 60" overflow="visible">
          {/* Handle */}
          <rect x="0" y="50" width="20" height="10" rx="2" fill="#64748b" />
          
          {/* Shaft - Dynamic Curve */}
          {/* Start at (20, 55). End at (90, 10). Control point dynamic. */}
          <path 
            d={`M 20,55 Q ${curveControlX},55 95,20`}
            fill="none"
            stroke={shaftColor}
            strokeWidth="4"
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
          
          {/* Head */}
          <ellipse 
             cx="95" cy="20" rx="15" ry="12" 
             fill="none" stroke={shaftColor} strokeWidth="3" 
             transform={`rotate(-20 95 20)`}
             className="transition-all duration-500 ease-out"
          />
        </svg>
      </div>
      <p className="text-sm font-bold text-cyan-700 mt-1">{description}</p>
    </div>
  );
};

// Since 'Weight' is often conflated with balance in simplified quizzes, 
// or if we strictly follow the 'weight' question id. 
const WeightBalanceVisual: React.FC<{ hoveredValue: string | null }> = ({ hoveredValue }) => {
  // Simulate balance visual based on weight selection (heavier often feels head heavy in visuals, lighter feels floaty)
  let rotation = 0;
  let text = "重量示意";
  
  if (hoveredValue) {
    if (hoveredValue.includes("5U")) {
      rotation = -15; // Floats up
      text = "極輕：揮速快";
    } else if (hoveredValue.includes("4U")) {
      rotation = 0; // Balanced
      text = "標準：攻守均衡";
    } else if (hoveredValue.includes("3U")) {
      rotation = 15; // Sinks down
      text = "偏重：殺球有力";
    }
  }

  return (
    <div className="h-32 w-full flex flex-col items-center justify-center mb-4 transition-all duration-300 bg-white/50 rounded-2xl border border-cyan-100 p-2">
      <div className="relative w-40 h-24 flex items-center justify-center">
        {/* Pivot */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-gray-400"></div>
        
        {/* Seesaw Plank */}
        <div 
           className="w-32 h-2 bg-cyan-600 rounded-full absolute bottom-[22px] transition-transform duration-500 ease-out origin-center"
           style={{ transform: `rotate(${rotation}deg)` }}
        >
            {/* Racket Icon on right */}
            <div className="absolute -right-2 -top-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan-800">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 22v-6" />
                </svg>
            </div>
             {/* Weight Icon on left */}
             <div className="absolute -left-2 -top-6">
                 <div className={`transition-all duration-300 bg-cyan-800 rounded-lg shadow-sm flex items-center justify-center text-white text-[10px] font-bold
                    ${rotation > 10 ? 'w-8 h-8' : rotation < -10 ? 'w-4 h-4' : 'w-6 h-6'}
                 `}>
                    kg
                 </div>
            </div>
        </div>
      </div>
      <p className="text-sm font-bold text-cyan-700 mt-1">{text}</p>
    </div>
  );
};


const Quiz: React.FC<QuizProps> = ({ question, currentStep, totalSteps, onAnswer, onBack, onHome }) => {
  // State for custom input handling
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [hoveredOption, setHoveredOption] = useState<string | null>(null);

  // Reset input state when question changes
  useEffect(() => {
    setShowInput(false);
    setInputValue('');
    setHoveredOption(null);
  }, [question.id]);

  // Calculate progress percentage
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleOptionClick = (option: Option) => {
    if (option.isCustom) {
      setShowInput(true);
    } else {
      onAnswer(option.value);
    }
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAnswer(inputValue.trim());
    }
  };

  return (
    <div className="flex flex-col min-h-screen max-w-xl mx-auto p-4 w-full">
      {/* Header / Nav */}
      <div className="flex items-center justify-between mb-6 pt-4">
        {/* Back Button */}
        <button 
          onClick={showInput ? () => setShowInput(false) : onBack}
          className="p-2 rounded-full hover:bg-white/50 text-cyan-700 transition-colors"
          disabled={currentStep === 0 && !showInput}
          style={{ opacity: (currentStep === 0 && !showInput) ? 0 : 1 }}
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        {/* Progress Counter */}
        <div className="text-cyan-800 font-bold text-lg">
          問題 {currentStep + 1} / {totalSteps}
        </div>
        
        {/* Home Button (Replaces Spacer) */}
        <button 
          onClick={onHome}
          className="p-2 rounded-full hover:bg-white/50 text-cyan-700 transition-colors"
          title="回首頁"
        >
           <Home className="w-6 h-6" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-cyan-100 rounded-full h-3 mb-8 shadow-inner">
        <div 
          className="bg-cyan-400 h-3 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(34,211,238,0.5)]"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card Area */}
      <div className="flex-1 flex flex-col items-center w-full relative">
        <div className="bg-white w-full rounded-[2.5rem] p-6 sm:p-10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 relative z-10 animate-fade-in">
          <div className="text-center mb-8 animate-float">
            <h2 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight leading-none mb-3">
              {question.text}
            </h2>
            {question.subText && (
              <p className="text-cyan-600 font-bold text-sm tracking-wide uppercase">
                {question.subText}
              </p>
            )}
          </div>

          {/* Dynamic Visual Aids */}
          <div className="w-full max-w-sm mx-auto mb-6">
              {question.id === 'stiffness' && <StiffnessVisual hoveredValue={hoveredOption} />}
              {question.id === 'weight' && <WeightBalanceVisual hoveredValue={hoveredOption} />}
          </div>

          {/* Dynamic Content: Options List OR Input Form */}
          <div className="w-full transition-all duration-300">
            {showInput ? (
              <form onSubmit={handleInputSubmit} className="animate-fade-in w-full">
                 <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
                    <label className="block text-slate-700 font-bold mb-3 text-lg">
                      請輸入你偏好的品牌：
                    </label>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="例如: Gosen, Redson, Flypower..."
                      className="w-full p-4 rounded-xl border-2 border-slate-200 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-50 outline-none text-lg bg-white text-slate-800 placeholder-slate-300 mb-6 transition-all"
                      autoFocus
                    />
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setShowInput(false)}
                        className="flex-1 py-3 rounded-xl bg-white border border-slate-200 text-slate-500 font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" /> 取消
                      </button>
                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="flex-1 py-3 rounded-xl bg-cyan-500 text-white font-bold hover:bg-cyan-600 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" /> 確定
                      </button>
                    </div>
                 </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-4 w-full">
                {question.options.map((option: Option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionClick(option)}
                    onMouseEnter={() => setHoveredOption(option.value)}
                    onMouseLeave={() => setHoveredOption(null)}
                    className="group relative bg-slate-50 hover:bg-cyan-50 border-2 border-transparent hover:border-cyan-200 rounded-2xl p-4 transition-all duration-200 text-left flex items-center"
                  >
                    <div className={`
                      w-12 h-12 rounded-xl flex items-center justify-center mr-4 shrink-0 transition-colors bg-white shadow-sm text-cyan-500 group-hover:bg-cyan-500 group-hover:text-white
                    `}>
                      {option.icon || <div className="w-4 h-4 rounded-full bg-cyan-300" />}
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 text-lg group-hover:text-cyan-800 tracking-tight">
                        {option.label}
                      </div>
                      {option.description && (
                        <div className="text-sm font-medium text-slate-500 group-hover:text-cyan-700 mt-0.5">
                          {option.description}
                        </div>
                      )}
                    </div>
                    <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-transform hover:-translate-x-1 text-cyan-400">
                      <ArrowLeft className="w-5 h-5 rotate-180" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Quiz;