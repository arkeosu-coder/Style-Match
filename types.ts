export type Category = 'Top' | 'Bottom' | 'Dress' | 'Shoes' | 'Accessory';

export interface ClothingItem {
  id: string;
  imageData: string; // Base64 string
  category: Category;
  dateAdded: number;
}

export interface Outfit {
  top?: ClothingItem;
  bottom?: ClothingItem;
  dress?: ClothingItem;
  shoes?: ClothingItem;
  accessory?: ClothingItem;
  dateGenerated: number;
}

export const CATEGORIES: Category[] = ['Top', 'Bottom', 'Dress', 'Shoes', 'Accessory'];