import React, { useState, useRef } from 'react';
import { Camera, Check, ChevronRight } from 'lucide-react';
import { Category, CATEGORIES, ClothingItem } from '../types';
import { processImage } from '../services/imageUtils';
import { v4 as uuidv4 } from 'uuid';

interface AddClothingProps {
  onAdd: (item: ClothingItem) => void;
  onCancel: () => void;
}

export const AddClothing: React.FC<AddClothingProps> = ({ onAdd, onCancel }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [processing, setProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProcessing(true);
      try {
        const processed = await processImage(e.target.files[0]);
        setPreview(processed);
        setStep(2);
      } catch (error) {
        alert('Error processing image. Please try again.');
      } finally {
        setProcessing(false);
      }
    }
  };

  const handleSave = () => {
    if (preview && selectedCategory) {
      const newItem: ClothingItem = {
        id: uuidv4(),
        imageData: preview,
        category: selectedCategory,
        dateAdded: Date.now(),
      };
      onAdd(newItem);
    }
  };

  return (
    <div className="flex flex-col h-full bg-pastel-white p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-pastel-dark">Add New Item</h2>
        <button onClick={onCancel} className="text-sm text-gray-500 font-medium">Cancel</button>
      </div>

      {step === 1 && (
        <div className="flex-1 flex flex-col items-center justify-center gap-6">
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="w-64 h-64 rounded-3xl border-4 border-dashed border-pastel-pink/50 flex flex-col items-center justify-center bg-white cursor-pointer hover:bg-pink-50 transition-colors"
          >
             {processing ? (
               <div className="animate-pulse text-pastel-pink">Processing...</div>
             ) : (
               <>
                 <Camera size={48} className="text-pastel-pink mb-4" />
                 <span className="text-gray-400 font-medium">Upload Photo</span>
               </>
             )}
          </div>
          <input 
            ref={fileInputRef}
            type="file" 
            accept="image/*" 
            className="hidden"
            onChange={handleFileChange}
          />
          <p className="text-sm text-gray-400 text-center px-8">
            Take a photo of your clothes against a plain background for best results.
          </p>
        </div>
      )}

      {step === 2 && preview && (
        <div className="flex-1 flex flex-col">
          <div className="w-full h-64 rounded-3xl overflow-hidden bg-white shadow-lg mb-8 relative">
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <button 
              onClick={() => setStep(1)}
              className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-xs backdrop-blur"
            >
              Retake
            </button>
          </div>

          <h3 className="text-lg font-bold mb-4 text-pastel-dark">Select Category</h3>
          <div className="grid grid-cols-2 gap-3 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`p-4 rounded-2xl text-left transition-all duration-200 flex justify-between items-center ${
                  selectedCategory === cat 
                    ? 'bg-pastel-pink text-white shadow-lg shadow-pink-200 scale-[1.02]' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="font-medium">{cat}</span>
                {selectedCategory === cat && <Check size={16} />}
              </button>
            ))}
          </div>

          <button
            disabled={!selectedCategory}
            onClick={handleSave}
            className={`mt-auto w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg ${
               selectedCategory 
               ? 'bg-gray-900 text-white shadow-gray-300 hover:scale-[1.02]' 
               : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Save to Wardrobe
          </button>
        </div>
      )}
    </div>
  );
};