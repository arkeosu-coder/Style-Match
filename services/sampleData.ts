import { ClothingItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

// Helper to create consistent IDs for sample data
const createSampleItem = (category: any, url: string): ClothingItem => ({
  id: uuidv4(),
  category,
  imageData: url,
  dateAdded: Date.now(),
});

export const SAMPLE_WARDROBE: ClothingItem[] = [
  // Tops
  createSampleItem('Top', 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&q=80'), // White blouse
  createSampleItem('Top', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&q=80'), // Floral top
  createSampleItem('Top', 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500&q=80'), // Black crop top
  createSampleItem('Top', 'https://images.unsplash.com/photo-1551163943-3f6a29e39426?w=500&q=80'), // Pink sweater
  createSampleItem('Top', 'https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=500&q=80'), // Striped tee
  createSampleItem('Top', 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80'), // Silk camisole
  createSampleItem('Top', 'https://images.unsplash.com/photo-1503341338985-c0477be52513?w=500&q=80'), // Red blouse

  // Bottoms
  createSampleItem('Bottom', 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&q=80'), // Jeans
  createSampleItem('Bottom', 'https://images.unsplash.com/photo-1582142324954-24e77503dc5b?w=500&q=80'), // Beige skirt
  createSampleItem('Bottom', 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&q=80'), // Black trousers
  createSampleItem('Bottom', 'https://images.unsplash.com/photo-1604705528621-c4e80264f635?w=500&q=80'), // White shorts
  createSampleItem('Bottom', 'https://images.unsplash.com/photo-1551488852-080175380d83?w=500&q=80'), // Plaid skirt
  
  // Dresses
  createSampleItem('Dress', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80'), // White dress
  createSampleItem('Dress', 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=500&q=80'), // Floral dress
  createSampleItem('Dress', 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80'), // Red evening dress
  createSampleItem('Dress', 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80'), // Black velvet dress
  createSampleItem('Dress', 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80'), // Summer sundress
  
  // Shoes
  createSampleItem('Shoes', 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80'), // Heels
  createSampleItem('Shoes', 'https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=500&q=80'), // Sneakers
  createSampleItem('Shoes', 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500&q=80'), // Ankle boots
  createSampleItem('Shoes', 'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=500&q=80'), // Red heels
  createSampleItem('Shoes', 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&q=80'), // White sneakers

  // Accessories
  createSampleItem('Accessory', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&q=80'), // Purse
  createSampleItem('Accessory', 'https://images.unsplash.com/photo-1584036553516-bf83210aa597?w=500&q=80'), // Sunglasses
  createSampleItem('Accessory', 'https://images.unsplash.com/photo-1582966786929-44d9d2b8d529?w=500&q=80'), // Wide brim hat
  createSampleItem('Accessory', 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=500&q=80'), // Red bag
  createSampleItem('Accessory', 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?w=500&q=80'), // Gold necklace
];