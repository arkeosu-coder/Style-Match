import React from 'react';
import { Sparkles } from 'lucide-react';

interface SuggestionRailProps {
  onSelectContext: (context: string) => void;
  disabled: boolean;
}

export const SuggestionRail: React.FC<SuggestionRailProps> = ({ onSelectContext, disabled }) => {
  // Simple quick tags for the home screen if we wanted to keep them, 
  // but mostly replaced by the Discover tab. 
  // We can keep a few generic ones here for quick access.
  const contexts = ['Casual', 'Work', 'Date', 'Comfy'];

  return (
    <div className="w-full mb-4">
      <div className="flex items-center gap-2 mb-3 px-1">
        <Sparkles size={14} className="text-gray-400" />
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Quick Mix</h3>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 pl-1">
        {contexts.map((label) => (
          <button
            key={label}
            onClick={() => onSelectContext(label)}
            disabled={disabled}
            className="px-4 py-2 rounded-full bg-white border border-pastel-beige text-xs font-medium text-gray-600 hover:bg-pastel-pink hover:text-white hover:border-pastel-pink transition-colors disabled:opacity-50 whitespace-nowrap"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};