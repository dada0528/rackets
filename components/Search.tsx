import React, { useState, useRef } from 'react';
import { Search as SearchIcon, ArrowLeft, Camera, Image as ImageIcon, Filter, PenTool, Layers, User, Heart, Lightbulb } from 'lucide-react';
import { RacketRecommendation } from '../types';

interface SearchProps {
  onSearch: (brand: string, query: string) => void;
  onImageSearch?: (base64: string, mimeType: string) => void;
  onBack: () => void;
  isSimilarMode?: boolean;
  isPlayerMode?: boolean;
  savedRackets?: RacketRecommendation[];
}

const BRANDS = [
  { label: '不限品牌 (All Brands)', value: '' },
  { label: 'Yonex (YY)', value: 'Yonex' },
  { label: 'Victor (勝利)', value: 'Victor' },
  { label: 'Li-Ning (李寧)', value: 'Li-Ning' },
  { label: 'Mizuno (美津濃)', value: 'Mizuno' },
  { label: 'Gosen (高神)', value: 'Gosen' },
  { label: 'Redson (瑞森)', value: 'Redson' },
  { label: 'Fleet (富力特)', value: 'Fleet' },
  { label: 'Exthree (超力)', value: 'Exthree' },
  { label: '自行輸入品牌 (Other)', value: 'custom' },
];

const Search: React.FC<SearchProps> = ({ onSearch, onImageSearch, onBack, isSimilarMode, isPlayerMode, savedRackets }) => {
  const [query, setQuery] = useState('');
  const [brandOption, setBrandOption] = useState('');
  const [customBrand, setCustomBrand] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      // Use custom brand text if 'custom' is selected, otherwise use dropdown value
      const finalBrand = brandOption === 'custom' ? customBrand.trim() : brandOption;
      onSearch(finalBrand, query.trim());
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onImageSearch) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        const base64Data = result.split(',')[1];
        const mimeType = result.split(',')[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
        onImageSearch(base64Data, mimeType);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const themeColor = isPlayerMode ? 'amber' : (isSimilarMode ? 'indigo' : 'cyan');
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-4 sm:p-8 font-sans selection:bg-indigo-100 selection:text-indigo-900 border-[8px] sm:border-[12px] border-white relative overflow-hidden">
      {/* Background ambient decoration */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 opacity-20 blur-[60px] sm:blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] rounded-full bg-gradient-to-bl from-indigo-400 to-purple-400 opacity-20 blur-[60px] sm:blur-[100px]" />

      <div className={`relative z-10 w-full max-w-md bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden animate-fade-in`}>
        {/* Top Header color line */}
        <div className={`h-2 sm:h-3 w-full bg-gradient-to-r from-${themeColor}-400 to-${themeColor}-600`} />
        
        <div className="p-6 sm:p-8">
          <button 
            onClick={onBack}
            className={`w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition-colors mb-4`}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="mb-8 flex flex-col items-center">
            <div className={`w-20 h-20 bg-${themeColor}-50 rounded-3xl flex items-center justify-center shadow-inner rotate-3 mb-6`}>
               {isPlayerMode ? <User className={`w-10 h-10 text-${themeColor}-500`} /> : (isSimilarMode ? <Layers className={`w-10 h-10 text-${themeColor}-500`} /> : <SearchIcon className={`w-10 h-10 text-${themeColor}-500`} />)}
            </div>
            
            <h2 className={`text-2xl sm:text-3xl font-black text-slate-800 tracking-tight text-center mb-3`}>
              {isPlayerMode ? '搜尋選手用拍' : (isSimilarMode ? '找尋相似球拍' : '搜尋隨身武器')}
            </h2>
            <p className="text-slate-500 font-medium text-center text-sm sm:text-base leading-relaxed px-4">
              {isPlayerMode ? '輸入世界級選手的名字，讓 AI 為你解析他們近期的配劍' : (isSimilarMode ? '喜歡某把拍子的手感？輸入型號，AI 為您推薦手感相近的款式' : '輸入任何球拍型號或關鍵字，AI 將為您找尋最新規格與評測')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full text-left space-y-5">
            {isSimilarMode && savedRackets && savedRackets.length > 0 && (
              <div className={`p-4 bg-${themeColor}-50/50 rounded-2xl border border-${themeColor}-100 transition-all focus-within:shadow-md focus-within:border-${themeColor}-300`}>
                <label className={`block text-xs sm:text-sm font-bold text-${themeColor}-700 mb-2 flex items-center gap-1.5`}>
                  <Heart className="w-4 h-4 fill-current" /> 從裝備袋快速匯入
                </label>
                <select 
                  className={`w-full p-2.5 sm:p-3 rounded-xl border-0 bg-white ring-1 ring-slate-200 focus:ring-2 focus:ring-${themeColor}-500 outline-none text-slate-700 font-medium transition-all cursor-pointer`}
                  onChange={(e) => {
                    if(e.target.value) {
                      const selected = savedRackets[Number(e.target.value)];
                      if(selected) {
                        setBrandOption('custom');
                        setCustomBrand(selected.brand);
                        setQuery(selected.name);
                      }
                    }
                  }}
                  defaultValue=""
                >
                  <option value="" disabled>選擇已收藏的球拍...</option>
                  {savedRackets.map((r, idx) => (
                    <option key={idx} value={idx}>{r.brand} {r.name}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Brand Selector */}
            {!isPlayerMode && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2 ml-1">
                    指定品牌 <span className="text-slate-400 font-normal">(可選)</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                      <Filter className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400" />
                    </div>
                    <select
                      value={brandOption}
                      onChange={(e) => setBrandOption(e.target.value)}
                      className={`w-full p-3 sm:p-4 pl-10 sm:pl-12 rounded-[1.25rem] bg-slate-50 border border-slate-200 focus:border-${themeColor}-500 focus:ring-4 focus:ring-${themeColor}-500/10 outline-none text-slate-700 font-medium appearance-none transition-all cursor-pointer hover:bg-slate-100 text-sm sm:text-base`}
                    >
                      {BRANDS.map((b) => (
                        <option key={b.value} value={b.value}>{b.label}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>

                {/* Custom Brand Input (Only visible when 'custom' is selected) */}
                {brandOption === 'custom' && (
                  <div className="relative animate-fade-in">
                     <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                      <PenTool className="h-4 w-4 sm:h-5 sm:w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      value={customBrand}
                      onChange={(e) => setCustomBrand(e.target.value)}
                      placeholder="請輸入品牌名稱 (例如: Flypower)"
                      className={`w-full p-3 sm:p-4 pl-10 sm:pl-12 rounded-[1.25rem] bg-white border border-slate-300 focus:border-${themeColor}-500 focus:ring-4 focus:ring-${themeColor}-500/10 outline-none text-slate-800 font-medium transition-all text-sm sm:text-base`}
                      autoFocus
                    />
                  </div>
                )}
              </div>
            )}

            {/* Text Query Input */}
            <div>
              <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2 ml-1">
                {isPlayerMode ? '選手姓名 / 稱號' : '目標球拍型號 / 關鍵字'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isPlayerMode ? "例如: 戴資穎, 安洗瑩, 李梓嘉..." : "例如: Astrox 100ZZ, 龍牙之刃..."}
                  className={`w-full p-4 sm:p-5 pr-14 sm:pr-16 rounded-[1.25rem] border border-slate-300 focus:border-${themeColor}-500 focus:ring-4 focus:ring-${themeColor}-500/10 outline-none text-base sm:text-lg font-bold bg-white text-slate-800 placeholder-slate-300 transition-all shadow-sm`}
                />
                
                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />

                {/* Camera/Upload Button inside input */}
                {!isSimilarMode && !isPlayerMode && (
                  <button
                    type="button"
                    onClick={triggerFileInput}
                    className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 hover:border-cyan-200 transition-all group shadow-sm"
                    title="上傳圖片辨識"
                  >
                    <Camera className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={!query.trim()}
              className={`w-full group mt-8 relative inline-flex flex-col items-center justify-center p-4 sm:p-5 text-base sm:text-lg font-black text-white transition-all duration-300 bg-${themeColor}-600 rounded-[1.25rem] hover:bg-${themeColor}-700 shadow-xl shadow-${themeColor}-500/30 hover:shadow-2xl hover:shadow-${themeColor}-500/40 hover:-translate-y-1 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 overflow-hidden`}
            >
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
              <div className="flex items-center gap-3 relative z-10">
                {isPlayerMode ? '搜尋選手球拍' : (isSimilarMode ? '尋找推薦' : '開始解析')}
                {isPlayerMode ? <User className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" /> : (isSimilarMode ? <Layers className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" /> : <SearchIcon className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />)}
              </div>
            </button>
            
            {!isSimilarMode && !isPlayerMode && (
              <div className="mt-4 text-xs sm:text-sm text-slate-400 font-medium text-center flex items-center justify-center gap-1.5">
                 <Lightbulb className="w-4 h-4 text-amber-500" />
                 直接拍照或上傳球拍圖片，讓 AI 自動辨識！
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Search;