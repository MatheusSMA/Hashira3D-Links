import type { Product } from './types';
import data from './placeholder-images.json';

const placeholderImages = data.placeholderImages;

export const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Articulated Flexi-Rex',
    description: 'A fun, articulated T-Rex that can be posed in various ways. Printed with high-quality, durable PLA.',
    productUrl: '#',
    marketplace: 'Mercado Livre',
    imageUrl: placeholderImages.find(p => p.id === 'flexi-rex')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'flexi-rex')?.imageHint,
  },
  {
    id: '2',
    name: '3DBenchy - The Jolly 3D Printing Torture-Test',
    description: 'The classic 3DBenchy boat, a must-have for any 3D printing enthusiast. Perfect for calibrating your printer or as a desk ornament.',
    productUrl: '#',
    marketplace: 'Shopee',
    imageUrl: placeholderImages.find(p => p.id === 'benchy')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'benchy')?.imageHint,
  },
  {
    id: '3',
    name: 'Custom Photo Lithophane',
    description: 'Turn your favorite photos into stunning 3D printed lithophanes. A magical way to bring your memories to life when held up to a light source.',
    productUrl: '#',
    marketplace: 'TikTok Shop',
    imageUrl: placeholderImages.find(p => p.id === 'lithophane')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'lithophane')?.imageHint,
  },
  {
    id: '4',
    name: 'D&D Dragonborn Miniature',
    description: 'A highly-detailed Dragonborn warrior miniature for your tabletop RPG campaigns. Comes unpainted, ready for you to customize.',
    productUrl: '#',
    marketplace: 'Other',
    imageUrl: placeholderImages.find(p => p.id === 'dnd-miniature')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'dnd-miniature')?.imageHint,
  },
  {
    id: '5',
    name: 'Modern Geometric Headphone Stand',
    description: 'A stylish and sturdy headphone stand with a unique geometric design. Keeps your desk organized and your headphones safe.',
    productUrl: '#',
    marketplace: 'Mercado Livre',
    imageUrl: placeholderImages.find(p => p.id === 'headphone-stand')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'headphone-stand')?.imageHint,
  },
  {
    id: '6',
    name: 'Desk Cable Management Clips',
    description: 'A set of 10 versatile cable clips to tame the cable chaos on your desk. Easy to install with adhesive backing.',
    productUrl: '#',
    marketplace: 'Temu',
    imageUrl: placeholderImages.find(p => p.id === 'cable-organizer')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'cable-organizer')?.imageHint,
  },
];
