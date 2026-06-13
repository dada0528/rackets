import React, { useState } from 'react';
import { ArrowLeft, GitCompare, Plus, X } from 'lucide-react';
import { StringCompareItem } from '../types';

const BRANDS = ['Yonex', 'Victor', 'Kizuna', 'Mizuno', 'Gosen', 'Li-Ning'];

const STRING_MODELS: Record<string, string[]> = {
  'Yonex': ['BG65', 'BG80', 'BG66UM', 'Exbolt 63', 'Exbolt 65', 'Exbolt 68', 'Aerosonic', 'Aerobite'],
  'Victor': ['VBS-66N', 'VBS-63', 'VBS-68', 'VBS-69', 'VBS-70', 'VBS-61'],
  'Kizuna': ['Z63', 'Z65', 'Z69', 'Z58', 'Z61'],
  'Mizuno': ['MZ66', 'MZ67', '65H'],
  'Gosen': ['G-Tone 5', 'G-Tone 9', 'Ryzone 65'],
  'Li-Ning': ['N61', 'N65', 'N68', 'No.1', 'No.5', 'No.7']
};

interface StringCompareInputProps {
  onCompare: (strings: StringCompareItem[]) => void;
  onBack: () => void;
}

const StringCompareInput: React.FC<StringCompareInputProps> = ({ onCompare, onBack }) => {
  const [selectedStrings, setSelectedStrings] = useState<StringCompareItem[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>('Yonex');
  const [customName, setCustomName] = useState('');

  const handleSelect = (brand: string, name: string) => {
    if (!selectedStrings.some(s => s.brand === brand && s.name === name)) {
      setSelectedStrings([...selectedStrings, { brand, name }]);
    }
  };

  const handleRemove = (index: number) => {
    setSelectedStrings(selectedStrings.filter((_, i) => i !== index));
  };

  const handleAddCustom = () => {
    if (customName.trim()) {
      handleSelect(selectedBrand, customName.trim());
      setCustomName('');
    }
  };

  const handleCompare = () => {
    if (selectedStrings.length >= 2) {
      onCompare(selectedStrings);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 text-center animate-float relative overflow-x-hidden">
      <button
        onClick={onBack}
        className="absolute top-4 sm:top-6 left-4 sm:left-6 p-3 bg-white/80 rounded-full shadow-md text-gray-600 hover:bg-violet-50 hover:text-violet-600 transition-all z-10"
      >
        <ArrowLeft className="w-6 h-6" />
      </button>

      <div className="bg-white/90 backdrop-blur-md p-6 sm:p-10 rounded-[2rem] sm:rounded-[3rem] shadow-2xl border border-violet-100 max-w-2xl w-full">
        <div className="mb-6 flex justify-center mt-6 sm:mt-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-violet-100 rounded-full flex items-center justify-center shadow-inner">
            <GitCompare className="w-8 h-8 sm:w-10 sm:h-10 text-violet-600" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mb-2">羽球線對比</h2>
        <p className="text-gray-500 mb-8 font-medium text-sm sm:text-base">請選擇或輸入 2 條以上的羽球線進行詳細評比</p>

        {/* Selected Strings Area */}
        <div className="mb-8 min-h-[80px] p-4 bg-violet-50/50 rounded-2xl border border-violet-100 flex flex-wrap gap-2 items-center justify-center">
          {selectedStrings.length === 0 ? (
            <span className="text-violet-400 font-medium text-sm">尚未選擇任何羽球線</span>
          ) : (
            selectedStrings.map((s, idx) => (
              <div key={idx} className="bg-white border border-violet-200 text-violet-700 px-3 sm:px-4 py-2 rounded-xl flex items-center gap-2 font-bold shadow-sm text-sm sm:text-base">
                {s.brand} {s.name}
                <button onClick={() => handleRemove(idx)} className="text-violet-400 hover:text-red-500 transition-colors shrink-0">
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Brand Selection Tabs */}
        <div className="w-full mb-6">
          <div className="flex overflow-x-auto pb-2 gap-2 snap-x scrollbar-hide -mx-2 px-2 sm:mx-0 sm:px-0">
            {BRANDS.map(brand => (
              <button
                key={brand}
                onClick={() => { setSelectedBrand(brand); setCustomName(''); }}
                className={`snap-start shrink-0 px-4 py-2 rounded-xl font-bold transition-all text-sm sm:text-base ${
                  selectedBrand === brand 
                    ? 'bg-violet-500 text-white shadow-md' 
                    : 'bg-violet-50 text-violet-600 hover:bg-violet-100'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Popular List for Selected Brand */}
        <div className="text-left mb-6">
          <label className="block text-sm font-bold text-violet-700 mb-3 ml-1">選擇 {selectedBrand} 熱門線材</label>
          <div className="flex flex-wrap gap-2">
            {(STRING_MODELS[selectedBrand] || []).map(model => {
              const isSelected = selectedStrings.some(s => s.brand === selectedBrand && s.name === model);
              return (
                <button
                  key={model}
                  onClick={() => handleSelect(selectedBrand, model)}
                  disabled={isSelected}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    isSelected 
                      ? 'bg-violet-100 text-violet-400 cursor-not-allowed border border-transparent' 
                      : 'bg-white border border-gray-200 text-gray-600 hover:border-violet-300 hover:text-violet-600 shadow-sm'
                  }`}
                >
                  {model}
                </button>
              );
            })}
          </div>
        </div>

        {/* Custom Input */}
        <div className="text-left mb-8">
          <label className="block text-sm font-bold text-violet-700 mb-2 ml-1">自行輸入 {selectedBrand} 其它型號</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="例如: BG-AS"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="flex-1 min-w-0 p-3 rounded-xl border-2 border-violet-100 focus:border-violet-400 focus:ring-4 focus:ring-violet-50 outline-none text-gray-700 font-medium bg-white text-sm sm:text-base"
              onKeyDown={(e) => e.key === 'Enter' && handleAddCustom()}
            />
            <button
              onClick={handleAddCustom}
              disabled={!customName.trim()}
              className="shrink-0 p-3 bg-violet-500 text-white rounded-xl hover:bg-violet-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
            >
              <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleCompare}
          disabled={selectedStrings.length < 2}
          className="w-full group relative inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-bold text-white transition-all duration-200 bg-violet-500 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 hover:bg-violet-600 hover:scale-105 shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          開始對比評估 ({selectedStrings.length})
          <GitCompare className="ml-2 w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default StringCompareInput;
