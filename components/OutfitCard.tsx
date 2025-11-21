import React, { useState } from 'react';
import { Outfit } from '../types';
import { Sparkles, Loader2 } from 'lucide-react';
import { getStylistAdvice } from '../services/geminiService';

interface OutfitCardProps {
  outfit: Outfit | null;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ outfit }) => {
  const [advice, setAdvice] = useState<string>("");
  const [loadingAdvice, setLoadingAdvice] = useState(false);

  if (!outfit) {
    return (
      <div className="w-full h-96 bg-white rounded-3xl border-2 border-dashed border-pastel-beige flex flex-col items-center justify-center text-gray-400 p-8 text-center">
        <div className="bg-pastel-mint/30 p-4 rounded-full mb-4">
          <Sparkles className="text-teal-600/50" size={32} />
        </div>
        <p className="text-lg font-medium">No outfit generated yet.</p>
        <p className="text-sm mt-2">Upload clothes and tap Generate!</p>
      </div>
    );
  }

  const handleGetAdvice = async () => {
    setLoadingAdvice(true);
    const text = await getStylistAdvice(outfit);
    setAdvice(text);
    setLoadingAdvice(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-3xl shadow-xl shadow-pastel-pink/20 p-6 border border-pastel-pink/20 transition-all duration-500 animate-fade-in">
        <div className="grid grid-cols-2 gap-4">
          {/* Main Body Area */}
          <div className="col-span-2 flex gap-4 h-64">
             {outfit.dress ? (
               <div className="flex-1 h-full rounded-2xl overflow-hidden bg-pastel-beige/20 relative group">
                 <img src={outfit.dress.imageData} alt="Dress" className="w-full h-full object-cover" />
                 <div className="absolute bottom-2 left-2 bg-white/80 backdrop-blur px-2 py-1 rounded text-xs font-medium text-gray-600">Dress</div>
               </div>
             ) : (
               <>
                <div className="flex-1 h-full flex flex-col gap-4">
                  <div className="flex-1 rounded-2xl overflow-hidden bg-pastel-beige/20 relative">
                     {outfit.top ? (
                       <img src={outfit.top.imageData} alt="Top" className="w-full h-full object-cover" />
                     ) : (
                       <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50">Top</div>
                     )}
                  </div>
                  <div className="flex-1 rounded-2xl overflow-hidden bg-pastel-beige/20 relative">
                     {outfit.bottom ? (
                       <img src={outfit.bottom.imageData} alt="Bottom" className="w-full h-full object-cover" />
                     ) : (
                       <div className="w-full h-full flex items-center justify-center text-gray-300 bg-gray-50">Bottom</div>
                     )}
                  </div>
                </div>
               </>
             )}
          </div>

          {/* Accessories Row */}
          <div className="col-span-2 flex gap-4 h-32">
             <div className="flex-1 rounded-2xl overflow-hidden bg-pastel-mint/20 relative">
                {outfit.shoes ? (
                   <img src={outfit.shoes.imageData} alt="Shoes" className="w-full h-full object-cover" />
                ) : (
                   <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">No Shoes</div>
                )}
             </div>
             <div className="flex-1 rounded-2xl overflow-hidden bg-pastel-pink/20 relative">
                {outfit.accessory ? (
                   <img src={outfit.accessory.imageData} alt="Acc" className="w-full h-full object-cover" />
                ) : (
                   <div className="w-full h-full flex items-center justify-center text-gray-300 text-sm">No Acc.</div>
                )}
             </div>
          </div>
        </div>
      </div>
      
      {/* AI Advice Section */}
      <div className="bg-white/60 backdrop-blur rounded-2xl p-4 border border-white shadow-sm">
         {!advice && !loadingAdvice && (
            <button 
              onClick={handleGetAdvice}
              className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold text-teal-700 bg-pastel-mint/50 hover:bg-pastel-mint rounded-xl transition-colors"
            >
               <Sparkles size={16} /> Ask AI Stylist
            </button>
         )}
         
         {loadingAdvice && (
           <div className="flex items-center justify-center py-3 text-teal-700 gap-2">
             <Loader2 className="animate-spin" size={18} />
             <span className="text-sm font-medium">Consulting the stylist...</span>
           </div>
         )}

         {advice && (
           <div className="animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="bg-pastel-mint rounded-full p-2 mt-1">
                   <Sparkles size={16} className="text-teal-800" />
                </div>
                <p className="text-sm text-gray-700 leading-relaxed italic">
                  "{advice}"
                </p>
              </div>
           </div>
         )}
      </div>
    </div>
  );
};