import { GoogleGenAI, Type } from "@google/genai";
import { Outfit, ClothingItem } from '../types';

// Helper to convert URL to base64 for the API if needed
const getImageData = async (source: string): Promise<string | null> => {
  if (source.startsWith('data:')) {
    return source.split(',')[1];
  } else if (source.startsWith('http')) {
    try {
      const response = await fetch(source);
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("Failed to fetch image for API", e);
      return null;
    }
  }
  return null;
};

export const getStylistAdvice = async (outfit: Outfit): Promise<string> => {
  try {
    if (!process.env.API_KEY) {
      return "Add your API Key to get professional stylist tips!";
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const parts: any[] = [];
    let promptText = "You are a fashion stylist. Look at this outfit combination. ";
    
    const addItemToParts = async (role: string, source?: string) => {
      if (!source) return;
      const base64 = await getImageData(source);
      if (base64) {
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64
          }
        });
        promptText += `I have included an image of the ${role}. `;
      }
    };

    if (outfit.dress) {
      await addItemToParts("dress", outfit.dress.imageData);
    } else {
      await addItemToParts("top", outfit.top?.imageData);
      await addItemToParts("bottom", outfit.bottom?.imageData);
    }
    await addItemToParts("shoes", outfit.shoes?.imageData);
    await addItemToParts("accessory", outfit.accessory?.imageData);

    promptText += "Provide a short, 1-2 sentence fun comment about why this works. Keep it light.";

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
    });

    return response.text || "Looking good!";
  } catch (error) {
    console.error("Error fetching stylist advice:", error);
    return "This outfit looks ready to go! (AI advice unavailable)";
  }
};

export const suggestOutfit = async (wardrobe: ClothingItem[], context: string): Promise<Outfit | null> => {
  if (!process.env.API_KEY) {
    console.warn("No API key for smart suggestion");
    return null;
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Limit to recent items to avoid payload issues, max 20 items for better variety
    const recentItems = wardrobe.slice(-20);
    
    const parts: any[] = [];
    let promptText = `I have the following clothing items in my wardrobe. Please select the best combination for the following context: "${context}". 
    
    Items available (I will provide images corresponding to these IDs):
    `;

    for (const item of recentItems) {
      promptText += `- ID: ${item.id}, Category: ${item.category}\n`;
      const base64 = await getImageData(item.imageData);
      if (base64) {
        parts.push({
          inlineData: { mimeType: 'image/jpeg', data: base64 }
        });
      }
    }

    promptText += `
    Return a JSON object containing the IDs of the selected items.
    The Outfit must either have a 'dress' OR a 'top' and 'bottom'. 
    It should optionally have 'shoes' and 'accessory' if they fit the style.
    `;

    parts.push({ text: promptText });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topId: { type: Type.STRING },
            bottomId: { type: Type.STRING },
            dressId: { type: Type.STRING },
            shoesId: { type: Type.STRING },
            accessoryId: { type: Type.STRING },
            reasoning: { type: Type.STRING }
          }
        }
      }
    });

    if (!response.text) return null;

    const result = JSON.parse(response.text);
    
    const findItem = (id?: string) => recentItems.find(i => i.id === id);

    const outfit: Outfit = {
      dateGenerated: Date.now(),
      top: findItem(result.topId),
      bottom: findItem(result.bottomId),
      dress: findItem(result.dressId),
      shoes: findItem(result.shoesId),
      accessory: findItem(result.accessoryId),
    };

    // Fallback validation: If AI returned both dress and top/bottom, prefer dress if it exists, or clear dress if top/bottom exist
    if (outfit.dress && (outfit.top || outfit.bottom)) {
      outfit.top = undefined;
      outfit.bottom = undefined;
    }

    return outfit;

  } catch (e) {
    console.error("Smart suggest failed", e);
    return null;
  }
}