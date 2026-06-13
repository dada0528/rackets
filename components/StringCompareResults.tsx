import React from 'react';
import { StringComparisonAnalysis } from '../types';
import { ArrowLeft, Home, GitCompare, CheckCircle2, XCircle, Info, Download, Loader2 } from 'lucide-react';
import html2canvas from 'html2canvas';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface StringCompareResultsProps {
  analysis: StringComparisonAnalysis;
  onBack: () => void;
  onHome: () => void;
}

const StringCompareResults: React.FC<StringCompareResultsProps> = ({ analysis, onBack, onHome }) => {
  const [isExporting, setIsExporting] = React.useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const container = document.getElementById('string-comparison-main-container');
      if (container) {
        // Temporarily adjust for export
        const originalStyle = container.style.cssText;
        container.style.width = '1200px';
        container.style.margin = '0';
        container.style.padding = '40px';
        container.style.background = '#fef4ff'; // Light violet bg
        
        // Hide buttons
        const actionArea = document.getElementById('string-action-area');
        if (actionArea) actionArea.style.display = 'none';

        const canvas = await html2canvas(container, {
          scale: 2,
          useCORS: true,
          logging: false
        });

        // Restore
        container.style.cssText = originalStyle;
        if (actionArea) actionArea.style.display = 'flex';

        const link = document.createElement('a');
        link.download = `羽球線對比分析.png`;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (error) {
      console.error("Export failed", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8 pt-20 relative overflow-hidden font-sans">
      {/* Background ambient decoration */}
      <div className="fixed top-[-10%] right-[-5%] w-[300px] h-[300px] bg-gradient-to-tr from-violet-200 to-fuchsia-300 opacity-20 rounded-full blur-[80px] z-0 pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-5%] w-[250px] h-[250px] bg-gradient-to-bl from-indigo-200 to-purple-300 opacity-20 rounded-full blur-[80px] z-0 pointer-events-none"></div>

      {/* Top Nav */}
      <div className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-40 px-6 py-4 flex items-center justify-between border-b border-slate-100 shadow-sm">
        <button onClick={onBack} className="p-2 text-slate-500 hover:text-violet-600 bg-slate-50 shadow-sm rounded-full transition-colors font-medium flex items-center border border-slate-100">
           <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-bold text-slate-800 text-lg flex items-center gap-2">
           <GitCompare className="w-5 h-5 text-violet-500" /> 線材深度對比
        </span>
        <button onClick={onHome} className="p-2 text-slate-500 hover:text-violet-600 bg-slate-50 shadow-sm rounded-full transition-colors font-medium flex items-center border border-slate-100">
           <Home className="w-5 h-5" />
        </button>
      </div>

      <div id="string-comparison-main-container" className="max-w-6xl mx-auto space-y-8 pb-24 relative z-10">
        {/* Summary Card */}
        <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 animate-slide-up relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <GitCompare className="w-32 h-32 text-violet-900" />
          </div>
          <h2 className="text-2xl font-black text-slate-800 flex items-center gap-3 mb-4">
            <span className="p-2 bg-violet-50 text-violet-500 rounded-xl"><Info className="w-6 h-6" /></span>
            總評分析
          </h2>
          <p className="text-slate-600 text-lg leading-relaxed font-medium">
             {analysis.summary}
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          {analysis.strings.map((str, idx) => {
            const radarData = [
              { subject: '耐用度', value: str.durability },
              { subject: '彈性', value: str.repulsion },
              { subject: '控球', value: str.control },
              { subject: '擊球音', value: str.hittingSound },
            ];

            return (
            <div key={idx} className="bg-white rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 flex flex-col animate-slide-up transition-transform hover:-translate-y-1" style={{ animationDelay: `${0.1 * (idx + 1)}s` }}>
               <div className="h-2 sm:h-3 bg-gradient-to-r from-violet-400 to-fuchsia-400 w-full" />
               <div className="p-4 sm:p-8 flex-1 flex flex-col">
                 <div className="mb-4 sm:mb-6 text-center sm:text-left">
                    <span className="inline-block px-3 py-1 bg-violet-50 text-violet-700 text-xs sm:text-sm font-extrabold uppercase tracking-wider rounded-lg mb-2 w-full sm:w-auto">
                      {str.brand}
                    </span>
                    <h3 className="text-xl sm:text-3xl font-black text-slate-800 tracking-tight leading-none mb-2">{str.name}</h3>
                    <div className="mt-2 flex flex-col sm:flex-row items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-500 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl sm:rounded-full justify-center sm:justify-start">
                       <div>線徑: <span className="text-violet-700">{str.diameter}</span></div>
                       <div className="hidden sm:block">|</div>
                       <div>打感: <span className="text-violet-700">{str.feeling}</span></div>
                    </div>
                 </div>

                 {/* Stats Radar Chart */}
                 <div className="w-full h-[160px] sm:h-[220px] mb-4 sm:mb-6 pointer-events-none -ml-2 sm:ml-0">
                   <ResponsiveContainer width="100%" height="100%">
                     <RadarChart cx="50%" cy="50%" outerRadius="65%" data={radarData}>
                       <PolarGrid stroke="#f1f5f9" />
                       <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11, fontWeight: 'bold' }} />
                       <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                       <Radar name={str.name} dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} strokeWidth={2} />
                     </RadarChart>
                   </ResponsiveContainer>
                 </div>

                 <div className="flex-1 flex flex-col gap-3 sm:gap-4">
                    {/* Advantages */}
                    <div className="bg-emerald-50/80 p-4 sm:p-5 rounded-2xl border border-emerald-100/50">
                      <h4 className="font-bold text-emerald-800 flex items-center gap-2 mb-3 text-sm sm:text-base">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" /> 優點
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {str.advantages.map((adv, i) => (
                          <li key={i} className="text-emerald-700 text-xs sm:text-sm font-medium flex gap-2">
                            <span className="text-emerald-400 shrink-0 mt-0.5">•</span> <span>{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Disadvantages */}
                    <div className="bg-rose-50/80 p-4 sm:p-5 rounded-2xl border border-rose-100/50">
                      <h4 className="font-bold text-rose-800 flex items-center gap-2 mb-3 text-sm sm:text-base">
                        <XCircle className="w-5 h-5 text-rose-500 shrink-0" /> 缺點
                      </h4>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {str.disadvantages.map((dis, i) => (
                          <li key={i} className="text-rose-700 text-xs sm:text-sm font-medium flex gap-2">
                            <span className="text-rose-400 shrink-0 mt-0.5">•</span> <span>{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                 </div>

                 {/* Suitable For */}
                 <div className="mt-4 sm:mt-6 p-4 sm:p-5 bg-violet-50/80 rounded-2xl border border-violet-100/50">
                   <h4 className="font-bold text-violet-800 text-xs sm:text-sm mb-2 flex items-center gap-1.5">
                     <Info className="w-4 h-4 text-violet-500" /> 適用推薦
                   </h4>
                   <p className="text-violet-700 text-xs sm:text-sm font-medium leading-relaxed">
                     {str.suitableFor}
                   </p>
                 </div>
               </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* Action Area */}
      <div id="string-action-area" className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent pointer-events-none z-30 flex justify-center pb-8 border-t border-violet-100">
        <button
            onClick={handleExport}
            disabled={isExporting}
            className="pointer-events-auto flex items-center justify-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-full font-bold shadow-2xl hover:bg-black hover:scale-105 active:scale-95 transition-all w-full max-w-sm"
          >
            {isExporting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
            {isExporting ? '生成圖片中...' : '下載對比分析圖'}
        </button>
      </div>

    </div>
  );
};

export default StringCompareResults;
