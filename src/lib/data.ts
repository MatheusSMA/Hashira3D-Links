import type { Product } from './types';
import data from './placeholder-images.json';

const placeholderImages = data.placeholderImages;

export const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Flexi-Rex Articulado',
    description: 'Um T-Rex divertido e articulado que pode ser posicionado de várias maneiras. Impresso com PLA de alta qualidade e durável.',
    productUrl: '#',
    marketplace: 'Mercado Livre',
    imageUrl: placeholderImages.find(p => p.id === 'flexi-rex')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'flexi-rex')?.imageHint,
  },
  {
    id: '2',
    name: '3DBenchy - O Teste de Tortura para Impressão 3D',
    description: 'O clássico barco 3DBenchy, um item essencial para qualquer entusiasta da impressão 3D. Perfeito para calibrar sua impressora ou como ornamento de mesa.',
    productUrl: '#',
    marketplace: 'Shopee',
    imageUrl: placeholderImages.find(p => p.id === 'benchy')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'benchy')?.imageHint,
  },
  {
    id: '3',
    name: 'Litofania de Foto Personalizada',
    description: 'Transforme suas fotos favoritas em impressionantes litofanias impressas em 3D. Uma maneira mágica de dar vida às suas memórias quando colocadas contra uma fonte de luz.',
    productUrl: '#',
    marketplace: 'TikTok Shop',
    imageUrl: placeholderImages.find(p => p.id === 'lithophane')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'lithophane')?.imageHint,
  },
  {
    id: '4',
    name: 'Miniatura de Dragonborn para D&D',
    description: 'Uma miniatura de guerreiro Dragonborn altamente detalhada para suas campanhas de RPG de mesa. Vem sem pintura, pronta para você personalizar.',
    productUrl: '#',
    marketplace: 'Outro',
    imageUrl: placeholderImages.find(p => p.id === 'dnd-miniature')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'dnd-miniature')?.imageHint,
  },
  {
    id: '5',
    name: 'Suporte Geométrico Moderno para Fone de Ouvido',
    description: 'Um suporte de fone de ouvido elegante e resistente com um design geométrico exclusivo. Mantém sua mesa organizada e seus fones de ouvido seguros.',
    productUrl: '#',
    marketplace: 'Mercado Livre',
    imageUrl: placeholderImages.find(p => p.id === 'headphone-stand')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'headphone-stand')?.imageHint,
  },
  {
    id: '6',
    name: 'Clipes Organizadores de Cabos para Mesa',
    description: 'Um conjunto de 10 clipes de cabo versáteis para domar o caos de cabos em sua mesa. Fácil de instalar com adesivo na parte de trás.',
    productUrl: '#',
    marketplace: 'Temu',
    imageUrl: placeholderImages.find(p => p.id === 'cable-organizer')?.imageUrl,
    imageHint: placeholderImages.find(p => p.id === 'cable-organizer')?.imageHint,
  },
];
