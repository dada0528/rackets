import React, { useEffect, useState } from 'react';
import { Lightbulb, Feather, Zap, Flame, Globe, Ruler, Activity, Clock, RotateCw, Wind, Trophy, Dumbbell, ArrowLeft } from 'lucide-react';

const TIPS = [
  "正在分析你的打法數據...",
  "搜尋各大品牌最新型號 (2024-2025)...",
  "比較球拍參數與平衡點...",
  "過濾不適合的規格...",
  "挑選最適合你的神兵利器...",
  "AI 正在閱讀球拍評測報告...",
  "驗證球拍上市年份..."
];

const FUN_FACTS = [
  {
    icon: <Feather className="w-6 h-6" />,
    title: "16 根的堅持",
    text: "一顆標準的羽球必須『剛好』由 16 根鵝毛組成，多一根或少一根都會嚴重影響飛行穩定度！"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "最快的球類運動",
    text: "羽球是目前球速最快的運動！殺球的世界紀錄已經突破 560 km/h，這比高鐵的全速還快得多！"
  },
  {
    icon: <Flame className="w-6 h-6" />,
    title: "燃脂效率之王",
    text: "羽球折返跑多、爆發力強。一場高強度的羽球賽，其跑動距離往往比網球還長，燃脂效率極高。"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "來自印度的遊戲",
    text: "現代羽球起源於印度的「Poona (浦那)」遊戲，19世紀被英國軍官帶回歐洲後才演變成 Badminton。"
  },
  {
    icon: <Ruler className="w-6 h-6" />,
    title: "1.15 公尺的考驗",
    text: "發球不能太高！現在國際規則規定，發球擊球點的高度不得超過 1.15 公尺，對高個子選手是一大挑戰。"
  },
  {
    icon: <Dumbbell className="w-6 h-6" />,
    title: "手腕 vs 手臂",
    text: "羽球與網球發力不同：網球多用手臂大肌群，而羽球更講究「手指與手腕」的瞬間鞭打發力。"
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "最長的比賽",
    text: "羽球史上最長的比賽持續了 2 小時 41 分鐘（2016 亞錦賽女雙），這對選手的體力是地獄般的考驗！"
  },
  {
    icon: <RotateCw className="w-6 h-6" />,
    title: "4000 RPM 的轉速",
    text: "殺球時，羽球不僅飛得快，轉速也極高！擊出瞬間，羽球的轉速可達每分鐘 4000 轉以上，有助於穩定飛行。"
  },
  {
    icon: <Wind className="w-6 h-6" />,
    title: "室內無風的秘密",
    text: "專業羽球賽場的空調風速必須嚴格控制（甚至關閉），因為羽球太輕（約5克），微風就會改變落點。"
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "湯姆斯盃",
    text: "湯姆斯盃 (Thomas Cup) 是羽球界最高榮譽的男子團體賽，與女子團體賽「優霸盃」齊名。"
  }
];

interface LoadingProps {
  onBack?: () => void;
}

const Loading: React.FC<LoadingProps> = ({ onBack }) => {
  const [tipIndex, setTipIndex] = useState(0);
  const [fact, setFact] = useState(FUN_FACTS[0]);
  const [progress, setProgress] = useState(0);
  const [isTakingLong, setIsTakingLong] = useState(false);

  useEffect(() => {
    // Rotating tips
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 2500);

    // Pick a random fun fact on mount
    const randomFact = FUN_FACTS[Math.floor(Math.random() * FUN_FACTS.length)];
    setFact(randomFact);

    // Fake Progress Bar Simulation
    const progressTimer = setInterval(() => {
        setProgress(prev => {
            if (prev >= 90) return prev; // Stall at 90%
            const increment = Math.random() * 5 + 1; // Random increment
            return Math.min(prev + increment, 90);
        });
    }, 500);

    // Taking Long Timer (e.g., 8 seconds)
    const longTimer = setTimeout(() => {
        setIsTakingLong(true);
    }, 8000);

    return () => {
        clearInterval(interval);
        clearInterval(progressTimer);
        clearTimeout(longTimer);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 text-center overflow-hidden bg-[#f8fafc] border-[8px] sm:border-[12px] border-white relative">
      {/* Background ambient decoration */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 opacity-20 blur-[60px] sm:blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-bl from-indigo-400 to-purple-400 opacity-20 blur-[60px] sm:blur-[100px]" />

      <div className="relative z-10 w-full max-w-sm flex flex-col items-center">
        <div className="relative mb-8 w-full h-[150px]">
          
          {/* Animated Badminton Rally SVG */}
          <svg width="100%" height="100%" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-lg">
            <defs>
              {/* Racket Definition */}
              <g id="racket">
                {/* Handle */}
                <rect x="-3" y="25" width="6" height="25" rx="2" fill="#1e293b" />
                <rect x="-4" y="45" width="8" height="15" rx="2" fill="#0f172a" />
                {/* Shaft */}
                <rect x="-2" y="15" width="4" height="15" fill="#94a3b8" />
                {/* Frame */}
                <ellipse cx="0" cy="0" rx="18" ry="22" stroke="#38bdf8" strokeWidth="4" fill="none" />
                {/* Strings */}
                <path d="M-10 -15 L10 15 M10 -15 L-10 15 M0 -20 L0 20 M-14 0 L14 0" stroke="#bae6fd" strokeWidth="1" />
              </g>

              {/* Shuttlecock Definition */}
              <g id="shuttle">
                <path d="M6 0 L-2 -6 L-2 6 Z" fill="white" />
                <circle cx="6" cy="0" r="2.5" fill="#3b82f6" />
                <path d="M-2 -6 L-8 -8 M-2 6 L-8 8" stroke="white" strokeWidth="1"/>
              </g>
            </defs>

            {/* Left Racket Container */}
            <g className="racket-left" transform="translate(30, 80)">
               <use href="#racket" />
            </g>

            {/* Right Racket Container */}
            <g className="racket-right" transform="translate(170, 80) scale(-1, 1)">
               <use href="#racket" /> 
               {/* Override stroke color for right racket to make it distinct */}
               <ellipse cx="0" cy="0" rx="18" ry="22" stroke="#818cf8" strokeWidth="4" fill="none" />
            </g>

            {/* Shuttlecock Container */}
            <g className="shuttle-wrapper">
               <use href="#shuttle" />
            </g>
          </svg>
        </div>

        <h3 className="text-2xl font-black text-slate-800 mb-2 tracking-wide">
          {isTakingLong ? "搜尋比預期更久..." : "AI 正在全力運算中"}
        </h3>
        
        <p className="text-slate-500 h-6 transition-all duration-300 ease-in-out font-medium mb-6">
          {isTakingLong ? "正在深入比對各大網站資料，請稍候..." : TIPS[tipIndex]}
        </p>

        {/* Progress Bar */}
        <div className="w-full h-3 bg-white border border-slate-200 rounded-full mb-10 overflow-hidden shadow-inner">
            <div 
               className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full transition-all duration-500 ease-out relative overflow-hidden" 
               style={{ width: `${progress}%` }}
            >
               <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 animate-[shimmer_1.5s_infinite]" />
            </div>
        </div>

        {/* Fun Fact Card */}
        <div className="w-full animate-fade-in-up mb-8">
          <div className="relative group">
            {/* Glowing Effect Background */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-200 to-cyan-200 rounded-2xl blur opacity-40 transition duration-1000"></div>
            
            <div className="relative bg-white/90 backdrop-blur-sm p-5 sm:p-6 rounded-2xl border border-blue-50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-left">
              {/* Card Header */}
              <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
                <div className="bg-gradient-to-tr from-amber-400 to-orange-400 p-1.5 rounded-lg text-white shadow-sm">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <span className="text-xs font-black text-slate-700 tracking-wider">
                  羽球冷知識
                </span>
              </div>

              {/* Card Content */}
              <div className="flex gap-4 items-start">
                 <div className="p-3 bg-slate-50 rounded-xl text-blue-500 shrink-0 border border-slate-100">
                    {fact.icon}
                 </div>
                 <div>
                   <h4 className="font-bold text-slate-800 mb-1.5">{fact.title}</h4>
                   <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      {fact.text}
                   </p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        {onBack && (
            <button 
              onClick={onBack}
              className={`
                  flex items-center gap-2 px-6 py-2.5 rounded-full font-bold transition-all
                  ${isTakingLong ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-100' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200 shadow-sm'}
              `}
            >
               <ArrowLeft className="w-4 h-4" />
               {isTakingLong ? "等太久了？點此回到上一頁" : "取消搜尋"}
            </button>
        )}
      </div>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        /* Shuttle Motion */
        .shuttle-wrapper {
          animation: shuttle-rally 1.2s infinite ease-in-out;
          transform-origin: center;
        }

        @keyframes shuttle-rally {
          0% {
            transform: translate(50px, 60px) rotate(0deg);
            animation-timing-function: ease-out;
          }
          45% {
            transform: translate(100px, 30px) rotate(10deg); /* High point arc */
            animation-timing-function: ease-in;
          }
          50% {
            transform: translate(150px, 60px) rotate(180deg); /* Hit right side, flip */
            animation-timing-function: ease-out;
          }
          95% {
             transform: translate(100px, 30px) rotate(190deg); /* High point return */
             animation-timing-function: ease-in;
          }
          100% {
            transform: translate(50px, 60px) rotate(360deg); /* Back to start */
          }
        }

        /* Left Racket Swing */
        .racket-left {
          transform-origin: 30px 130px; /* Pivot at grip bottom */
          animation: swing-left 1.2s infinite linear;
        }

        @keyframes swing-left {
          0% { transform: translate(30px, 80px) rotate(-30deg); } /* Hit */
          10% { transform: translate(30px, 80px) rotate(0deg); } /* Follow through */
          50% { transform: translate(30px, 80px) rotate(10deg); } /* Prepare */
          90% { transform: translate(30px, 80px) rotate(-40deg); } /* Wind up */
          100% { transform: translate(30px, 80px) rotate(-30deg); } /* Hit */
        }

        /* Right Racket Swing */
        .racket-right {
          transform-origin: 170px 130px; /* Pivot at grip bottom */
          animation: swing-right 1.2s infinite linear;
        }

        @keyframes swing-right {
          0% { transform: translate(170px, 80px) scale(-1, 1) rotate(10deg); } /* Prepare */
          40% { transform: translate(170px, 80px) scale(-1, 1) rotate(-40deg); } /* Wind up */
          50% { transform: translate(170px, 80px) scale(-1, 1) rotate(-30deg); } /* Hit */
          60% { transform: translate(170px, 80px) scale(-1, 1) rotate(0deg); } /* Follow through */
          100% { transform: translate(170px, 80px) scale(-1, 1) rotate(10deg); }
        }
      `}</style>
    </div>
  );
};

export default Loading;