import React from 'react';
import { ChevronRight, Search, Heart, Activity, Globe, Layers, User, GitCompare, Zap, ArrowRight } from 'lucide-react';

interface IntroProps {
  onStart: () => void;
  onStringMode: () => void;
  onSearchMode: () => void;
  onSimilarMode: () => void;
  onPlayerMode: () => void;
  onStringCompareMode: () => void;
  onGearBagMode: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart, onStringMode, onSearchMode, onSimilarMode, onPlayerMode, onStringCompareMode, onGearBagMode }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 sm:p-8 font-sans selection:bg-indigo-100 selection:text-indigo-900 border-[8px] sm:border-[12px] border-white relative overflow-hidden">
        {/* Background ambient decoration */}
        <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 opacity-20 blur-[60px] sm:blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-bl from-indigo-400 to-purple-400 opacity-20 blur-[60px] sm:blur-[100px]" />

        <div className="max-w-[1100px] w-full bg-white rounded-[2rem] sm:rounded-[3rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden flex flex-col md:flex-row relative z-10 animate-fade-in">
            
            {/* Left Hero Section (Graphic & Title) */}
            <div className="md:w-[45%] bg-slate-900 p-8 sm:p-12 text-white relative overflow-hidden flex flex-col justify-center">
                {/* Abstract dynamic lines for sporty feel */}
                <div className="absolute inset-0 opacity-[0.15] pointer-events-none">
                    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                        <path d="M-100 200 L500 -100" stroke="currentColor" strokeWidth="40" />
                        <path d="M-100 250 L500 -50" stroke="currentColor" strokeWidth="10" />
                        <path d="M-100 400 L500 100" stroke="currentColor" strokeWidth="20" />
                    </svg>
                </div>
                
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="inline-flex items-center gap-1.5 bg-blue-500/20 text-blue-300 px-3.5 py-1.5 rounded-full text-xs font-bold mb-8 border border-blue-500/30 backdrop-blur-sm self-start">
                            <Globe className="w-3.5 h-3.5" />
                            AI 即時聯網搜尋引擎
                        </div>
                        
                        <h1 className="text-4xl sm:text-5xl font-black mb-5 leading-[1.1] tracking-tight">
                            羽球裝備<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                智能推薦系統
                            </span>
                        </h1>
                        
                        <p className="text-slate-400 text-base sm:text-lg font-medium leading-relaxed max-w-[280px]">
                            找不到合適的球拍與羽球線嗎？<br/>讓 AI 根據您的打法，精準找出最佳神兵利器。
                        </p>
                    </div>

                    <div className="mt-12 sm:mt-16 w-full flex justify-end">
                        {/* Animated Shuttlecock element */}
                        <div className="relative w-32 h-32 sm:w-40 sm:h-40 group">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur-[40px] opacity-40 animate-pulse" />
                            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl animate-float">
                                <g transform="rotate(-35 50 50) translate(5, 10)">
                                    {/* Feathers */}
                                    <path d="M25 40 L45 75 L35 75 Z" fill="#f8fafc" />
                                    <path d="M40 30 L50 70 L45 75 Z" fill="#e2e8f0" />
                                    <path d="M50 25 L55 70 L50 70 Z" fill="#ffffff" />
                                    <path d="M65 30 L60 70 L55 75 Z" fill="#e2e8f0" />
                                    <path d="M80 40 L65 75 L55 75 Z" fill="#f8fafc" />
                                    
                                    {/* Base */}
                                    <path d="M35 75 Q50 95 65 75 Z" fill="#38bdf8" />
                                    <path d="M38 75 Q50 85 62 75" fill="none" stroke="#bae6fd" strokeWidth="2" />
                                </g>
                                {/* Speed lines representing fast motion */}
                                <path d="M80 85 L100 105 M70 95 L85 110 M90 75 L110 95" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
                                <circle cx="15" cy="20" r="2" fill="#7dd3fc" className="animate-ping" />
                                <circle cx="85" cy="30" r="3" fill="#22d3ee" className="animate-pulse" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Interactive Section */}
            <div className="md:w-[55%] p-6 sm:p-10 flex flex-col justify-center bg-white">
                <h2 className="text-slate-800 text-xl font-black mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500 fill-amber-500" />
                    請選擇所需服務
                </h2>

                <div className="flex flex-col gap-4 sm:gap-6">
                    {/* Primary Call to Action */}
                    <button
                        onClick={onStart}
                        className="group relative w-full flex items-center justify-between p-5 sm:p-6 bg-gradient-to-r from-indigo-600 to-cyan-500 text-white rounded-[1.5rem] shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                    >
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
                        
                        <div className="flex flex-col items-start text-left relative z-10">
                            <span className="text-2xl font-black mb-1 sm:mb-2">球拍推薦測驗</span>
                            <span className="text-indigo-100 text-sm sm:text-base font-medium">回答幾道題，找出最適合您的專屬球拍</span>
                        </div>
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/20 flex flex-col items-center justify-center shrink-0 relative z-10 backdrop-blur-sm">
                            <ArrowRight className="w-6 h-6 sm:w-7 sm:h-7 group-hover:translate-x-1 transition-transform" />
                        </div>
                    </button>

                    {/* Bento Grid layout for secondary tools */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-2">
                        <ActionButton 
                            icon={<Activity className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="推薦球線"
                            color="cyan"
                            onClick={onStringMode}
                        />
                        <ActionButton 
                            icon={<GitCompare className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="羽球線對比"
                            color="violet"
                            onClick={onStringCompareMode}
                        />
                        <ActionButton 
                            icon={<Layers className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="找相似拍"
                            color="indigo"
                            onClick={onSimilarMode}
                        />
                        <ActionButton 
                            icon={<User className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="選手用拍"
                            color="amber"
                            onClick={onPlayerMode}
                        />
                        <ActionButton 
                            icon={<Search className="w-5 h-5 sm:w-6 sm:h-6" />}
                            title="找拍辨識"
                            color="slate"
                            onClick={onSearchMode}
                        />
                        <ActionButton 
                            icon={<Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />}
                            title="我的裝備"
                            color="pink"
                            onClick={onGearBagMode}
                        />
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};

interface ActionButtonProps {
    icon: React.ReactNode;
    title: string;
    onClick: () => void;
    color: 'cyan' | 'indigo' | 'amber' | 'slate' | 'violet' | 'pink';
}

const colorMap = {
    cyan: 'bg-cyan-50 text-cyan-700 hover:bg-cyan-100 border-cyan-100 hover:border-cyan-200',
    indigo: 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-100 hover:border-indigo-200',
    amber: 'bg-amber-50 text-amber-700 hover:bg-amber-100 border-amber-100 hover:border-amber-200',
    slate: 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-100 hover:border-slate-200',
    violet: 'bg-violet-50 text-violet-700 hover:bg-violet-100 border-violet-100 hover:border-violet-200',
    pink: 'bg-pink-50 text-pink-700 hover:bg-pink-100 border-pink-100 hover:border-pink-200',
};

const iconBgMap = {
    cyan: 'bg-white text-cyan-600',
    indigo: 'bg-white text-indigo-600',
    amber: 'bg-white text-amber-600',
    slate: 'bg-white text-slate-600',
    violet: 'bg-white text-violet-600',
    pink: 'bg-white text-pink-500',
};

const ActionButton: React.FC<ActionButtonProps> = ({ icon, title, onClick, color }) => {
    return (
        <button
            onClick={onClick}
            className={`group flex items-center justify-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-[1.25rem] border-2 ${colorMap[color]} transition-all duration-300 hover:-translate-y-1 hover:shadow-md active:scale-95 text-left`}
        >
            <div className={`p-2.5 sm:p-3 rounded-xl shadow-sm shrink-0 transition-transform group-hover:scale-110 ${iconBgMap[color]}`}>
                {icon}
            </div>
            <span className="font-bold text-[15px] sm:text-[17px] tracking-wide">{title}</span>
        </button>
    )
}

export default Intro;