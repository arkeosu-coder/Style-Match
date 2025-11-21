import React from 'react';
import { ClothingItem, Category } from '../types';
import { Trash2 } from 'lucide-react';

interface WardrobeGridProps {
  items: ClothingItem[];
  onDelete: (id: string) => void;
}

export const WardrobeGrid: React.FC<WardrobeGridProps> = ({ items, onDelete }) => {
  // Group items by category
  const grouped = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<Category, ClothingItem[]>);

  // Sort categories by specific order
  const order: Category[] = ['Top', 'Bottom', 'Dress', 'Shoes', 'Accessory'];

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8 text-gray-400">
         <div className="text-6xl mb-4">🧥</div>
         <h3 className="text-xl font-bold mb-2">Wardrobe Empty</h3>
         <p>Start by adding photos of your clothes!</p>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24 animate-fade-in">
       <h2 className="text-2xl font-bold text-pastel-dark mb-6">My Wardrobe</h2>
       
       {order.map(category => {
         if (!grouped[category]?.length) return null;
         return (
           <div key={category} className="mb-8">
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 pl-1">{category}</h3>
             <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
               {grouped[category].map(item => (
                 <div key={item.id} className="relative group aspect-square rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
                    <img src={item.imageData} alt={item.category} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="absolute top-1 right-1 bg-white/90 p-1.5 rounded-full text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-600 hover:bg-white"
                    >
                      <Trash2 size={14} />
                    </button>
                 </div>
               ))}
             </div>
           </div>
         );
       })}
    </div>
  );
};