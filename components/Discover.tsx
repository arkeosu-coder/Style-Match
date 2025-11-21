import React, { useState } from 'react';
import { Briefcase, PartyPopper, CloudRain, Sun, Moon, Coffee, Heart, Sparkles, Umbrella, Wind, Snowflake, Flame } from 'lucide-react';

interface DiscoverProps {
  onSelectContext: (context: string) => void;
}

export const Discover: React.FC<DiscoverProps> = ({ onSelectContext }) => {
  const [activeSection, setActiveSection] = useState<'event' | 'weather' | 'mood'>('event');

  const suggestions = {
    event: [
      { label: 'Date Night', icon: <Moon size={20} />, color: 'bg-purple-100 text-purple-700 border-purple-200', desc: 'Romantic & Chic' },
      { label: 'Office Day', icon: <Briefcase size={20} />, color: 'bg-slate-100 text-slate-700 border-slate-200', desc: 'Smart Casual' },
      { label: 'Party', icon: <PartyPopper size={20} />, color: 'bg-pink-100 text-pink-700 border-pink-200', desc: 'Fun & Bold' },
      { label: 'Brunch', icon: <Coffee size={20} />, color: 'bg-orange-100 text-orange-700 border-orange-200', desc: 'Relaxed Vibes' },
      { label: 'Wedding Guest', icon: <Heart size={20} />, color: 'bg-red-100 text-red-700 border-red-200', desc: 'Elegant' },
    ],
    weather: [
      { label: 'Sunny', icon: <Sun size={20} />, color: 'bg-yellow-100 text-yellow-700 border-yellow-200', desc: 'Light & Airy' },
      { label: 'Rainy', icon: <Umbrella size={20} />, color: 'bg-blue-100 text-blue-700 border-blue-200', desc: 'Cozy & Dry' },
      { label: 'Cold', icon: <Snowflake size={20} />, color: 'bg-cyan-100 text-cyan-700 border-cyan-200', desc: 'Warm Layers' },
      { label: 'Windy', icon: <Wind size={20} />, color: 'bg-gray-100 text-gray-700 border-gray-200', desc: 'Structured' },
      { label: 'Hot', icon: <Flame size={20} />, color: 'bg-orange-50 text-orange-600 border-orange-200', desc: 'Breathable' },
    ],
    mood: [
      { label: 'Confident', icon: <Sparkles size={20} />, color: 'bg-indigo-100 text-indigo-700 border-indigo-200', desc: 'Power Outfit' },
      { label: 'Comfy', icon: <Coffee size={20} />, color: 'bg-green-100 text-green-700 border-green-200', desc: 'Soft & Easy' },
      { label: 'Bold', icon: <PartyPopper size={20} />, color: 'bg-rose-100 text-rose-700 border-rose-200', desc: 'Stand Out' },
      { label: 'Minimalist', icon: <Moon size={20} />, color: 'bg-gray-100 text-gray-800 border-gray-200', desc: 'Clean Lines' },
    ]
  };

  return (
    <div className="p-6 pb-32 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-pastel-dark">Get Inspired</h1>
        <p className="text-gray-400 text-sm mt-1">Style based on your day</p>
      </header>

      {/* Tabs */}
      <div className="flex p-1 bg-gray-100 rounded-xl mb-8">
        {(['event', 'weather', 'mood'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSection(tab)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
              activeSection === tab 
                ? 'bg-white text-pastel-dark shadow-sm' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {suggestions[activeSection].map((item) => (
          <button
            key={item.label}
            onClick={() => onSelectContext(item.label)}
            className={`w-full text-left p-4 rounded-2xl border ${item.color} bg-opacity-50 hover:bg-opacity-100 transition-all active:scale-[0.98] flex items-center gap-4 group`}
          >
            <div className={`p-3 rounded-xl bg-white/80 shadow-sm group-hover:scale-110 transition-transform`}>
              {item.icon}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">{item.label}</h3>
              <p className="text-xs text-gray-600 opacity-80">{item.desc}</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/40 flex items-center justify-center text-gray-600">
              →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};