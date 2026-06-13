import React, { useState } from 'react';
import { RacketRecommendation, ComparisonAnalysis } from '../types';
import { ArrowLeft, Trophy, Sword, Zap, Target, Home, Download, Loader2, ImageIcon } from 'lucide-react';
import { RadarChart } from './Results';
import html2canvas from 'html2canvas';

interface ComparisonProps {
  rackets: [RacketRecommendation, RacketRecommendation];
  analysis: ComparisonAnalysis;
  onBack: () => void;
  onHome: () => void;
}

// ----------------------------------------------------------------------
// EXPORT LAYOUT
// ----------------------------------------------------------------------

const ComparisonExportLayout: React.FC<{
  r1: RacketRecommendation;
  r2: RacketRecommendation;
  analysis: ComparisonAnalysis;
}> = ({ r1, r2, analysis }) => {
  return (
    <div 
      id="comparison-export-container"
      className="font-sans relative flex flex-col text-gray-900 bg-gradient-to-br from-cyan-50 to-blue-50"
      style={{ 
        width: '1400px', 
        padding: '60px', 
        position: 'absolute',
        top: 0,
        left: '-9999px',
        zIndex: -1
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-12 pb-6 border-b-2 border-cyan-200/50">
        <div className="flex items-center gap-4">
            <svg width="60" height="60" viewBox="0 0 100 100" fill="none" className="drop-shadow-sm">
                <path d="M50 85C50 85 30 55 30 40C30 25 35 15 50 15C65 15 70 25 70 40C70 55 50 85 50 85Z" fill="white" stroke="#22D3EE" strokeWidth="3"/>
                <path d="M30 40L70 40" stroke="#22D3EE" strokeWidth="2"/>
                <path d="M50 85C50 90 45 95 50 95C55 95 50 90 50 85Z" fill="#0E7490"/>
            </svg>
            <h1 className="text-5xl font-bold text-cyan-900 tracking-tight">Q-Badminton</h1>
        </div>
        <p className="text-cyan-700 text-3xl font-bold">AI 球拍對戰分析</p>
      </div>

      {/* Rackets Grid */}
      <div className="grid grid-cols-[1fr_auto_1fr] gap-8 items-center mb-12">
        {/* Racket 1 */}
        <div className="bg-white rounded-[2rem] p-8 border-4 border-cyan-100 shadow-xl flex flex-col relative">
           {analysis.winner === r1.name && (
              <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 font-bold px-6 py-2 rounded-bl-2xl text-xl shadow-md z-10 flex items-center gap-2">
                 <Trophy className="w-6 h-6" /> Winner
              </div>
           )}
           <div className="text-center mb-6">
              <span className="text-base font-bold text-cyan-600 bg-cyan-50 px-4 py-2 rounded-full">{r1.brand}</span>
              <h3 className="text-4xl font-black text-gray-800 mt-4">{r1.name}</h3>
              <p className="text-xl text-gray-500 font-bold mt-2">{r1.series}</p>
           </div>
           <div className="flex justify-center mb-6">
              <RadarChart stats={r1.radarStats} color="#22d3ee" size={240} />
           </div>
           <div className="grid grid-cols-2 gap-4 text-xl bg-gray-50 p-6 rounded-2xl">
              <div className="text-gray-500">重量: <span className="text-gray-800 font-bold">{r1.weight}</span></div>
              <div className="text-gray-500">平衡: <span className="text-gray-800 font-bold">{r1.balance}</span></div>
              <div className="text-gray-500 col-span-2">硬度: <span className="text-gray-800 font-bold">{r1.stiffness}</span></div>
           </div>
        </div>

        {/* VS Badge */}
        <div className="flex flex-col items-center justify-center">
           <div className="bg-gradient-to-br from-red-500 to-pink-600 w-24 h-24 rounded-full flex items-center justify-center text-white font-black text-4xl shadow-2xl border-4 border-white">
              VS
           </div>
        </div>

        {/* Racket 2 */}
        <div className="bg-white rounded-[2rem] p-8 border-4 border-pink-100 shadow-xl flex flex-col relative">
            {analysis.winner === r2.name && (
              <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 font-bold px-6 py-2 rounded-bl-2xl text-xl shadow-md z-10 flex items-center gap-2">
                 <Trophy className="w-6 h-6" /> Winner
              </div>
           )}
           <div className="text-center mb-6">
              <span className="text-base font-bold text-pink-600 bg-pink-50 px-4 py-2 rounded-full">{r2.brand}</span>
              <h3 className="text-4xl font-black text-gray-800 mt-4">{r2.name}</h3>
              <p className="text-xl text-gray-500 font-bold mt-2">{r2.series}</p>
           </div>
           <div className="flex justify-center mb-6">
              <RadarChart stats={r2.radarStats} color="#f472b6" size={240} />
           </div>
           <div className="grid grid-cols-2 gap-4 text-xl bg-gray-50 p-6 rounded-2xl">
              <div className="text-gray-500">重量: <span className="text-gray-800 font-bold">{r2.weight}</span></div>
              <div className="text-gray-500">平衡: <span className="text-gray-800 font-bold">{r2.balance}</span></div>
              <div className="text-gray-500 col-span-2">硬度: <span className="text-gray-800 font-bold">{r2.stiffness}</span></div>
           </div>
        </div>
      </div>

      {/* Analysis Details */}
      <div className="bg-white rounded-[2rem] p-10 border border-white shadow-xl mb-12">
         {/* Summary */}
         <div className="mb-10 text-center">
            <h3 className="text-3xl font-bold text-cyan-900 mb-4 flex items-center justify-center gap-3">
              <span className="text-4xl">💬</span> AI 分析總結
            </h3>
            <p className="text-2xl text-gray-700 leading-relaxed font-medium">
               {analysis.summary}
            </p>
         </div>

         {/* Detailed Comparison Grid */}
         <div className="grid grid-cols-3 gap-8 mb-10">
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100">
               <div className="flex items-center gap-3 mb-4 text-red-700 font-bold text-2xl">
                  <Sword className="w-8 h-8" /> 攻擊力
               </div>
               <p className="text-gray-700 text-xl leading-relaxed">{analysis.powerComparison}</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
               <div className="flex items-center gap-3 mb-4 text-blue-700 font-bold text-2xl">
                  <Zap className="w-8 h-8" /> 速度與靈活
               </div>
               <p className="text-gray-700 text-xl leading-relaxed">{analysis.speedComparison}</p>
            </div>
            <div className="bg-emerald-50 p-6 rounded-3xl border border-emerald-100">
               <div className="flex items-center gap-3 mb-4 text-emerald-700 font-bold text-2xl">
                  <Target className="w-8 h-8" /> 控球手感
               </div>
               <p className="text-gray-700 text-xl leading-relaxed">{analysis.controlComparison}</p>
            </div>
         </div>

         {/* Final Verdict */}
         <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-8 rounded-3xl text-white shadow-lg">
             <div className="flex items-start gap-6">
                <div className="bg-white/20 p-4 rounded-full shrink-0">
                   <Trophy className="w-10 h-10 text-yellow-300" />
                </div>
                <div>
                   <h4 className="font-bold text-2xl mb-3 text-cyan-50">最終建議</h4>
                   <p className="text-xl font-medium leading-relaxed opacity-95">
                      {analysis.recommendation}
                   </p>
                </div>
             </div>
         </div>
      </div>

      {/* Footer */}
      <div className="pt-8 border-t-2 border-cyan-200/50 flex justify-between items-center text-gray-400">
         <span className="text-2xl font-bold text-cyan-800/40">Generated by Q-Badminton AI</span>
         <span className="text-4xl font-bold text-cyan-800/40" style={{fontFamily: "'Dancing Script', cursive"}}>Design by kunta</span>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// MAIN COMPONENT
// ----------------------------------------------------------------------

const Comparison: React.FC<ComparisonProps> = ({ rackets, analysis, onBack, onHome }) => {
  const [r1, r2] = rackets;
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    // Short delay to ensure React render cycle is complete if needed
    await new Promise(resolve => setTimeout(resolve, 100));

    // Capture the main container instead of a hidden export layout
    const element = document.getElementById('comparison-export-container');
    if (!element) {
      setIsGenerating(false);
      return;
    }

    try {
      const canvas = await html2canvas(element, { 
        scale: 2, // 2x scale for Retina-like crispness
        backgroundColor: '#ECFEFF',
        useCORS: true,
        logging: false
      });
      
      const link = document.createElement('a');
      link.href = canvas.toDataURL("image/png");
      // Filename: RacketA_vs_RacketB.png (remove special chars)
      const name1 = r1.name.replace(/[^a-zA-Z0-9]/g, '');
      const name2 = r2.name.replace(/[^a-zA-Z0-9]/g, '');
      link.download = `Battle_${name1}_vs_${name2}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Export failed:", error);
      alert("圖片生成失敗，請稍後再試。");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen p-4 pb-20 max-w-6xl mx-auto relative bg-gradient-to-br from-cyan-50 to-blue-50">
      
      {/* Hidden Export Layout */}
      <ComparisonExportLayout r1={r1} r2={r2} analysis={analysis} />

      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-4 px-2">
        <div className="flex items-center">
            <button 
            data-html2canvas-ignore="true"
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/50 text-cyan-700 transition-colors mr-4"
            >
            <ArrowLeft className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-cyan-800">
            球拍 PK 擂台
            </h2>
        </div>
        
        <div className="flex gap-2" data-html2canvas-ignore="true">
             <button 
              onClick={handleDownload}
              disabled={isGenerating}
              className="flex items-center gap-2 px-4 py-2 bg-white/60 text-cyan-700 rounded-full font-bold hover:bg-white hover:text-cyan-800 transition-all border border-cyan-100 shadow-sm disabled:opacity-50"
              title="下載分析圖"
            >
               {isGenerating ? <Loader2 className="w-5 h-5 animate-spin"/> : <Download className="w-5 h-5" />}
               <span className="hidden sm:inline">下載分析</span>
            </button>

            <button 
              onClick={onHome}
              className="p-2 rounded-full hover:bg-white/50 text-cyan-700 transition-colors"
            >
              <Home className="w-6 h-6" />
            </button>
        </div>
      </div>

      {/* Main Battle Arena (Interactive UI) */}
      <div className="flex flex-col md:flex-row gap-6 lg:gap-8 items-stretch mb-10 w-full max-w-5xl mx-auto">
        
        {/* Racket 1 Card */}
        <div className="flex-1 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] flex flex-col relative overflow-hidden transition-transform hover:-translate-y-1">
           {/* Top accent line */}
           <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
           {analysis.winner === r1.name && (
              <div className="absolute top-6 right-6 bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-bold px-4 py-1.5 rounded-full shadow-md z-10 flex items-center gap-1.5 text-sm">
                 <Trophy className="w-4 h-4" /> 最適配
              </div>
           )}
           <div className="text-left mb-6 mt-2">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">{r1.brand}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-none mt-1">{r1.name}</h3>
              <p className="text-cyan-600 font-bold text-sm tracking-wide uppercase mt-1.5">{r1.series} SERIES</p>
           </div>
           <div className="flex justify-center mb-6 pointer-events-none scale-100 sm:scale-110">
              <RadarChart stats={r1.radarStats} color="#22d3ee" size={160} />
           </div>
           <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 border border-slate-100 p-4 rounded-2xl w-full">
              <div className="text-slate-500 font-medium">重量/Weight<br/><span className="text-slate-800 text-lg font-black">{r1.weight}</span></div>
              <div className="text-slate-500 font-medium">平衡/Balance<br/><span className="text-slate-800 text-lg font-black">{r1.balance}</span></div>
              <div className="text-slate-500 font-medium col-span-2">中管/Stiffness<br/><span className="text-slate-800 text-lg font-black">{r1.stiffness}</span></div>
           </div>
        </div>

        {/* VS Badge (Desktop) */}
        <div className="hidden md:flex flex-col items-center justify-center shrink-0 w-16">
           <div className="relative">
              <div className="absolute inset-0 bg-red-400 blur-xl opacity-40 rounded-full animate-pulse"></div>
              <div className="bg-gradient-to-br from-rose-500 to-red-600 w-16 h-16 rounded-full flex items-center justify-center text-white font-black text-2xl shadow-[0_0_30px_rgba(244,63,94,0.4)] border-4 border-white z-10 relative">
                 VS
              </div>
           </div>
        </div>
        
        {/* VS Badge (Mobile) */}
        <div className="md:hidden flex items-center justify-center -my-6 z-10">
           <div className="bg-gradient-to-br from-rose-500 to-red-600 w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-xl shadow-[0_0_30px_rgba(244,63,94,0.4)] border-4 border-white">
              VS
           </div>
        </div>

        {/* Racket 2 Card */}
        <div className="flex-1 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] flex flex-col relative overflow-hidden transition-transform hover:-translate-y-1">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-400 to-rose-500"></div>
            {analysis.winner === r2.name && (
              <div className="absolute top-6 right-6 bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-bold px-4 py-1.5 rounded-full shadow-md z-10 flex items-center gap-1.5 text-sm">
                 <Trophy className="w-4 h-4" /> 最適配
              </div>
           )}
           <div className="text-left mb-6 mt-2">
              <span className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">{r2.brand}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight leading-none mt-1">{r2.name}</h3>
              <p className="text-pink-500 font-bold text-sm tracking-wide uppercase mt-1.5">{r2.series} SERIES</p>
           </div>
           <div className="flex justify-center mb-6 pointer-events-none scale-100 sm:scale-110">
              <RadarChart stats={r2.radarStats} color="#f43f5e" size={160} />
           </div>
           <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 border border-slate-100 p-4 rounded-2xl w-full">
              <div className="text-slate-500 font-medium">重量/Weight<br/><span className="text-slate-800 text-lg font-black">{r2.weight}</span></div>
              <div className="text-slate-500 font-medium">平衡/Balance<br/><span className="text-slate-800 text-lg font-black">{r2.balance}</span></div>
              <div className="text-slate-500 font-medium col-span-2">中管/Stiffness<br/><span className="text-slate-800 text-lg font-black">{r2.stiffness}</span></div>
           </div>
        </div>
      </div>

      {/* Analysis Result */}
      <div className="bg-white rounded-[2rem] p-8 sm:p-10 border border-slate-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] animate-fade-in-up w-full max-w-5xl mx-auto">
         
         {/* Summary */}
         <div className="mb-10 text-center">
            <h3 className="text-xl sm:text-2xl font-black text-slate-800 mb-4 inline-flex items-center gap-2">
              <span className="p-2 bg-cyan-50 text-cyan-500 rounded-xl"><Trophy className="w-6 h-6" /></span>
              AI 分析總結
            </h3>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium max-w-3xl mx-auto">
               {analysis.summary}
            </p>
         </div>

         {/* Detailed Comparison Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-red-200 hover:bg-red-50/50 transition-colors group">
               <div className="flex items-center gap-2 mb-3 text-slate-400 font-black tracking-wide text-sm uppercase group-hover:text-red-500 transition-colors">
                  <Sword className="w-5 h-5" /> 攻擊力
               </div>
               <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">{analysis.powerComparison}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-cyan-200 hover:bg-cyan-50/50 transition-colors group">
               <div className="flex items-center gap-2 mb-3 text-slate-400 font-black tracking-wide text-sm uppercase group-hover:text-cyan-500 transition-colors">
                  <Zap className="w-5 h-5" /> 速度與靈活
               </div>
               <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">{analysis.speedComparison}</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors group">
               <div className="flex items-center gap-2 mb-3 text-slate-400 font-black tracking-wide text-sm uppercase group-hover:text-emerald-500 transition-colors">
                  <Target className="w-5 h-5" /> 控球手感
               </div>
               <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium">{analysis.controlComparison}</p>
            </div>
         </div>

         {/* Final Verdict */}
         <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-6 sm:p-8 rounded-[1.5rem] text-white shadow-xl">
             <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                <div className="bg-white/10 p-3 rounded-2xl shrink-0 border border-white/10">
                   <Trophy className="w-8 h-8 text-yellow-400" />
                </div>
                <div>
                   <h4 className="font-bold text-lg mb-2 text-cyan-200 tracking-wide">最終建議</h4>
                   <p className="font-medium text-slate-200 leading-relaxed text-sm sm:text-base">
                      {analysis.recommendation}
                   </p>
                </div>
             </div>
         </div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Comparison;