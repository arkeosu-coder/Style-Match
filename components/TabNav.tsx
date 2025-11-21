import React from 'react';
import { Home, Shirt, PlusCircle, Lightbulb } from 'lucide-react';

interface TabNavProps {
  activeTab: 'home' | 'wardrobe' | 'add' | 'discover';
  setActiveTab: (tab: 'home' | 'wardrobe' | 'add' | 'discover') => void;
}

export const TabNav: React.FC<TabNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-pastel-beige pb-safe pt-2 px-4 shadow-[0_-4px_20px_rgba(0,0,0,0.02)] z-50">
      <div className="flex justify-between items-center max-w-md mx-auto h-16">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 transition-colors duration-300 w-16 ${
            activeTab === 'home' ? 'text-pink-500' : 'text-gray-400'
          }`}
        >
          <Home size={24} strokeWidth={activeTab === 'home' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('discover')}
          className={`flex flex-col items-center space-y-1 transition-colors duration-300 w-16 ${
            activeTab === 'discover' ? 'text-pink-500' : 'text-gray-400'
          }`}
        >
          <Lightbulb size={24} strokeWidth={activeTab === 'discover' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Ideas</span>
        </button>

        <button
          onClick={() => setActiveTab('add')}
          className={`flex flex-col items-center space-y-1 transition-colors duration-300 w-16 ${
            activeTab === 'add' ? 'text-pink-500' : 'text-gray-400'
          }`}
        >
          <PlusCircle size={24} strokeWidth={activeTab === 'add' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Add</span>
        </button>

        <button
          onClick={() => setActiveTab('wardrobe')}
          className={`flex flex-col items-center space-y-1 transition-colors duration-300 w-16 ${
            activeTab === 'wardrobe' ? 'text-pink-500' : 'text-gray-400'
          }`}
        >
          <Shirt size={24} strokeWidth={activeTab === 'wardrobe' ? 2.5 : 2} />
          <span className="text-[10px] font-medium">Closet</span>
        </button>
      </div>
    </nav>
  );
};