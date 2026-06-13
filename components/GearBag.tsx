import React, { useState } from 'react';
import { RacketRecommendation } from '../types';
import { ArrowLeft, Heart, PackageOpen, Info, X, Swords, ImageIcon, Loader2 } from 'lucide-react';
import { RacketCard } from './Results';
import html2canvas from 'html2canvas';

interface GearBagProps {
  savedRackets: RacketRecommendation[];
  onToggleFavorite: (racket: RacketRecommendation) => void;
  onCompare?: (r1: RacketRecommendation, r2: RacketRecommendation) => void;
  onBack: () => void;
}

interface ModalContent {
  title: string;
  content: string;
}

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

const GearBag: React.FC<GearBagProps> = ({ savedRackets, onToggleFavorite, onCompare, onBack }) => {
  const [modalContent, setModalContent] = useState<ModalContent | null>(null);
  const [selectedForCompare, setSelectedForCompare] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingText, setLoadingText] = useState("");

  const handleShowInfo = (title: string, content: string) => {
    setModalContent({ title, content });
  };

  const toggleSelection = (index: number) => {
    setSelectedForCompare(prev => {
      if (prev.includes(index)) {
        return prev.filter(i => i !== index);
      } else {
        // Allow multiple selections for download, logic handles PK for exactly 2
        return [...prev, index];
      }
    });
  };

  const startComparison = () => {
    if (selectedForCompare.length === 2 && onCompare) {
      const r1 = savedRackets[selectedForCompare[0]];
      const r2 = savedRackets[selectedForCompare[1]];
      onCompare(r1, r2);
    }
  };

  const handleDownloadSelected = async () => {
    if (selectedForCompare.length === 0) return;

    setIsGenerating(true);
    setLoadingText("準備中...");
    
    await new Promise(resolve => setTimeout(resolve, 300)); 

    try {
      let count = 0;
      for (const index of selectedForCompare) {
        count++;
        setLoadingText(`下載中 (${count}/${selectedForCompare.length})...`);

        const elementId = `export-gear-racket-${index}`;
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
          
          const r = savedRackets[index];
          const cleanBrand = r.brand.replace(/[^a-zA-Z0-9]/g, '');
          const cleanName = r.name.replace(/[^a-zA-Z0-9]/g, '');
          const fileName = `${cleanBrand}${cleanName}.png`;
          
          link.download = fileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          
          if (selectedForCompare.length > 1) {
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

  return (
    <div className="min-h-screen p-4 pb-20 max-w-6xl mx-auto relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pt-4 px-2">
        <div className="flex items-center">
            <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white/50 text-cyan-700 transition-colors mr-4"
            >
            <ArrowLeft className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-cyan-800 flex items-center gap-2">
            <Heart className="w-6 h-6 fill-pink-500 text-pink-500" />
            我的裝備袋
            </h2>
        </div>
        {/* Helper text for comparison */}
        {savedRackets.length >= 2 && (
            <div className="text-xs text-cyan-600 font-medium bg-cyan-50 px-3 py-1 rounded-full hidden sm:block">
               勾選 2 支球拍可進行 PK，勾選 1 支以上可下載圖卡
            </div>
        )}
      </div>

      {savedRackets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
           <div className="bg-white/50 p-8 rounded-full mb-6">
              <PackageOpen className="w-20 h-20 text-cyan-300" />
           </div>
           <h3 className="text-xl font-bold text-cyan-800 mb-2">裝備袋空空的</h3>
           <p className="text-cyan-600 mb-8">還沒有收藏任何球拍喔！快去搜尋或測驗看看吧。</p>
           <button 
             onClick={onBack}
             className="px-8 py-3 bg-cyan-400 text-white rounded-full font-bold hover:bg-cyan-500 shadow-lg transition-all hover:scale-105"
           >
             去挑選裝備
           </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-2 pb-24">
          {savedRackets.map((racket, index) => {
             const isSelected = selectedForCompare.includes(index);
             return (
                <div key={index} className="relative group">
                    <RacketCard 
                        id={`ui-gear-racket-${index}`}
                        racket={racket} 
                        index={index} 
                        onShowInfo={handleShowInfo}
                        isFavorite={true}
                        onToggleFavorite={onToggleFavorite}
                        isSelected={isSelected} // Pass visual selection state
                        onToggleSelect={() => toggleSelection(index)} // Pass function to RacketCard
                    />
                </div>
             );
          })}
        </div>
      )}

      {/* Floating Action Bar */}
      {selectedForCompare.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up flex gap-3">
             <button
                onClick={handleDownloadSelected}
                disabled={isGenerating}
                className="flex items-center gap-2 bg-white text-cyan-600 px-6 py-4 rounded-full font-bold shadow-xl hover:bg-cyan-50 transition-all border-2 border-cyan-100 disabled:opacity-50"
            >
                {isGenerating ? <Loader2 className="w-5 h-5 animate-spin"/> : <ImageIcon className="w-5 h-5" />}
                {isGenerating ? loadingText : `下載 (${selectedForCompare.length})`}
            </button>

            {selectedForCompare.length === 2 && (
                <button
                    onClick={startComparison}
                    className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-4 border-white/30 backdrop-blur-sm"
                >
                    <Swords className="w-6 h-6" />
                    開始 PK 比較
                </button>
            )}
        </div>
      )}

      <div style={{ position: 'absolute', top: '-9999px', left: '-9999px' }}>
        <div style={{ width: '1000px' }}>
            {savedRackets.map((racket, index) => (
              <div key={`export-${index}`} id={`export-gear-racket-${index}`} style={{ padding: '24px', backgroundColor: '#ECFEFF' }}>
                <RacketCard 
                    racket={racket} 
                    index={index} 
                    onShowInfo={() => {}} 
                    isFavorite={false} 
                    onToggleFavorite={() => {}} 
                    isStatic={true} 
                />
              </div>
            ))}
        </div>
      </div>

      <InfoModal content={modalContent} onClose={() => setModalContent(null)} />
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default GearBag;