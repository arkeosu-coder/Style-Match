import React, { useState, useEffect, useCallback } from 'react';
import { ClothingItem, Outfit, Category } from './types';
import { TabNav } from './components/TabNav';
import { OutfitCard } from './components/OutfitCard';
import { AddClothing } from './components/AddClothing';
import { WardrobeGrid } from './components/WardrobeGrid';
import { Discover } from './components/Discover';
import { RefreshCw, Wand2, Sparkles } from 'lucide-react';
import { SAMPLE_WARDROBE } from './services/sampleData';
import { suggestOutfit } from './services/geminiService';

const STORAGE_KEY = 'style_match_wardrobe_v2';

function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'wardrobe' | 'add' | 'discover'>('home');
  const [wardrobe, setWardrobe] = useState<ClothingItem[]>([]);
  const [todaysOutfit, setTodaysOutfit] = useState<Outfit | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [genMode, setGenMode] = useState<'random' | 'smart'>('random');
  const [smartContext, setSmartContext] = useState<string>('');

  // Load from local storage on mount, or seed sample data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWardrobe(parsed);
        } else {
          setWardrobe(SAMPLE_WARDROBE);
        }
      } catch (e) {
        console.error("Failed to load wardrobe", e);
        setWardrobe(SAMPLE_WARDROBE);
      }
    } else {
      // First time user: Load sample data
      setWardrobe(SAMPLE_WARDROBE);
    }
  }, []);

  // Save to local storage whenever wardrobe changes
  useEffect(() => {
    if (wardrobe.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wardrobe));
    }
  }, [wardrobe]);

  const handleAddItem = (item: ClothingItem) => {
    setWardrobe(prev => [...prev, item]);
    setActiveTab('home');
  };

  const handleDeleteItem = (id: string) => {
    if (window.confirm("Delete this item?")) {
      setWardrobe(prev => prev.filter(i => i.id !== id));
    }
  };

  const generateRandomOutfit = useCallback(() => {
    if (wardrobe.length === 0) return;
    
    const tops = wardrobe.filter(i => i.category === 'Top');
    const bottoms = wardrobe.filter(i => i.category === 'Bottom');
    const dresses = wardrobe.filter(i => i.category === 'Dress');
    const shoes = wardrobe.filter(i => i.category === 'Shoes');
    const accessories = wardrobe.filter(i => i.category === 'Accessory');

    const newOutfit: Outfit = { dateGenerated: Date.now() };

    // Logic: Decide between Dress vs Top+Bottom
    const hasDress = dresses.length > 0;
    const hasTopBottom = tops.length > 0 && bottoms.length > 0;

    let useDress = false;
    if (hasDress && hasTopBottom) {
      useDress = Math.random() > 0.5;
    } else if (hasDress) {
      useDress = true;
    } else if (hasTopBottom) {
      useDress = false;
    } else {
      // Not enough items for a full base outfit, try partial
      useDress = dresses.length > 0;
    }

    const pickRandom = (arr: ClothingItem[]) => arr.length ? arr[Math.floor(Math.random() * arr.length)] : undefined;

    if (useDress) {
      newOutfit.dress = pickRandom(dresses);
    } else {
      newOutfit.top = pickRandom(tops);
      newOutfit.bottom = pickRandom(bottoms);
    }

    newOutfit.shoes = pickRandom(shoes);
    newOutfit.accessory = pickRandom(accessories);

    setTodaysOutfit(newOutfit);
  }, [wardrobe]);

  const handleSmartGenerate = async (context: string) => {
    if (wardrobe.length === 0) return;
    
    // Set UI state
    setActiveTab('home');
    setIsGenerating(true);
    setGenMode('smart');
    setSmartContext(context);

    try {
      const outfit = await suggestOutfit(wardrobe, context);
      if (outfit) {
        setTodaysOutfit(outfit);
      } else {
        // Fallback if API fails or returns nothing
        generateRandomOutfit();
      }
    } catch (e) {
      generateRandomOutfit();
    } finally {
      setIsGenerating(false);
    }
  };

  const handleManualGenerate = () => {
    setIsGenerating(true);
    setGenMode('random');
    setSmartContext('');
    setTimeout(() => {
      generateRandomOutfit();
      setIsGenerating(false);
    }, 800);
  }

  // Render Logic
  const renderContent = () => {
    if (activeTab === 'add') {
      return (
        <AddClothing 
          onAdd={handleAddItem} 
          onCancel={() => setActiveTab('home')} 
        />
      );
    }

    if (activeTab === 'wardrobe') {
      return (
        <WardrobeGrid 
          items={wardrobe} 
          onDelete={handleDeleteItem} 
        />
      );
    }

    if (activeTab === 'discover') {
      return (
        <Discover onSelectContext={handleSmartGenerate} />
      );
    }

    // Home Tab
    return (
      <div className="p-6 pb-24 animate-fade-in flex flex-col h-full">
        <header className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-pastel-dark">Style Match</h1>
            <p className="text-gray-400 text-sm mt-1">Your personal daily stylist</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-pastel-pink/20 flex items-center justify-center text-xl">
            👗
          </div>
        </header>

        <div className="flex-1 flex flex-col gap-6 overflow-y-auto no-scrollbar">
          <section>
             <div className="flex justify-between items-end mb-4 px-1">
               <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-gray-700">
                    {genMode === 'smart' ? 'Styled For You' : "Today's Look"}
                  </h2>
                  {genMode === 'smart' && smartContext && (
                    <span className="px-2 py-0.5 bg-pastel-pink/20 text-pink-600 text-xs rounded-full font-medium border border-pink-100">
                      {smartContext}
                    </span>
                  )}
               </div>
               {todaysOutfit && <span className="text-xs text-gray-400">{new Date(todaysOutfit.dateGenerated).toLocaleDateString()}</span>}
             </div>
             <OutfitCard outfit={todaysOutfit} />
          </section>

          <div className="mt-auto">
             {/* Home Page Generate Section */}
             <div className="bg-white p-5 rounded-3xl border border-pastel-beige shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-gray-500">
                   <Sparkles size={18} className="text-yellow-400" fill="currentColor" />
                   <span className="text-sm font-medium">Instant Styling</span>
                </div>
                
                <button
                  onClick={handleManualGenerate}
                  disabled={isGenerating || wardrobe.length === 0}
                  className="w-full py-4 rounded-2xl bg-pastel-dark text-white font-bold text-lg shadow-lg shadow-gray-300 hover:bg-gray-700 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                >
                  {isGenerating ? (
                    <RefreshCw className="animate-spin" />
                  ) : (
                    <>
                      <Wand2 size={20} /> 
                      <span>Generate Outfit</span>
                    </>
                  )}
                </button>
                
                {isGenerating && (
                  <div className="text-center mt-3 text-sm text-pastel-pink animate-pulse font-medium">
                    {genMode === 'smart' ? 'AI is curating your look...' : 'Mixing and matching...'}
                  </div>
                )}

                {!isGenerating && wardrobe.length === 0 && (
                  <p className="text-center mt-3 text-xs text-red-400">
                    Add items to your closet to start!
                  </p>
                )}
             </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-pastel-white text-gray-800 font-sans overflow-hidden relative selection:bg-pastel-pink selection:text-white">
      <div className="max-w-md mx-auto h-screen bg-white shadow-2xl relative overflow-y-auto no-scrollbar">
        {renderContent()}
      </div>
      {activeTab !== 'add' && (
        <TabNav activeTab={activeTab} setActiveTab={setActiveTab} />
      )}
    </div>
  );
}

export default App;