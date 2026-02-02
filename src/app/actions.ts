'use server';

import { generateMissingImage } from '@/ai/flows/generate-missing-image';
import { Product } from '@/lib/types';
import { initializeFirebase } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';

export async function handleGenerateImage(productDescription: string) {
  if (!productDescription) {
    return { error: 'A descrição do produto é necessária para gerar uma imagem.' };
  }
  try {
    const result = await generateMissingImage({ productDescription });
    return { imageDataUri: result.imageDataUri };
  } catch (e) {
    console.error(e);
    return { error: 'Falha ao gerar a imagem. Por favor, tente novamente mais tarde.' };
  }
}

export async function addProduct(product: Omit<Product, 'id'>) {
  try {
    const { firestore } = initializeFirebase();
    if (!firestore) {
      throw new Error('Firestore not initialized');
    }
    const docRef = await addDoc(collection(firestore, 'products'), {
      ...product,
      createdAt: new Date(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding product:', error);
    return { success: false, error: (error as Error).message };
  }
}

export async function searchMakerWorld(query: string) {
  console.log(`Buscando na MakerWorld por: ${query}`);
  // Em um aplicativo real, você buscaria em uma API.
  // Aqui, retornamos dados fixos para demonstração.
  
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simula a latência da rede

  if (query.toLowerCase().includes('dragon')) {
    return [
      { id: 'mw1', name: 'Dragão de Cristal Articulado', productUrl: 'https://makerworld.com/en/models/12345', imageUrl: 'https://picsum.photos/seed/m-dragon1/400/300' },
      { id: 'mw2', name: 'Dragão Voador V2', productUrl: 'https://makerworld.com/en/models/67890', imageUrl: 'https://picsum.photos/seed/m-dragon2/400/300' },
    ];
  }
  if (query.toLowerCase().includes('barco')) {
    return [
        { id: 'mw3', name: 'Barco Benchy', productUrl: 'https://makerworld.com/en/models/11111', imageUrl: 'https://picsum.photos/seed/m-benchy/400/300' },
    ]
  }
  return [];
}

export async function fetchProductDetails(url: string) {
    console.log(`Buscando detalhes para a URL: ${url}`);
    // Em um aplicativo real, você usaria uma biblioteca de web scraping como Cheerio ou Puppeteer.
    // Aqui, retornamos dados fixos para demonstração baseados na URL.
    
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simula a latência da rede
  
    if (url.includes('makerworld.com')) {
      return { 
          success: true, 
          name: 'Produto da MakerWorld de Exemplo', 
          description: 'Um impressionante modelo 3D encontrado na MakerWorld, pronto para impressão.',
          imageUrl: 'https://picsum.photos/seed/m-world1/400/300' 
      };
    }
    if (url.includes('shopee.com.br')) {
        return { 
            success: true, 
            name: 'Produto da Shopee de Exemplo',
            description: 'Descrição de um produto de exemplo encontrado na Shopee. Ótima qualidade e preço baixo.',
            imageUrl: 'https://picsum.photos/seed/shopee1/400/300'
        };
    }
    if (url.includes('mercadolivre.com.br')) {
        return { 
            success: true, 
            name: 'Item do Mercado Livre',
            description: 'Descrição de um item de exemplo do Mercado Livre. Chega amanhã com frete grátis!',
            imageUrl: 'https://picsum.photos/seed/ml1/400/300'
        };
    }
    if (url.includes('temu.com')) {
        return { 
            success: true, 
            name: 'Achado da Temu',
            description: 'Um achado incrível da Temu. Compre agora com um grande desconto.',
            imageUrl: 'https://picsum.photos/seed/temu1/400/300'
        };
    }
    if (url.includes('tiktok.com/shop')) {
        return { 
            success: true, 
            name: 'Viral do TikTok Shop',
            description: 'Este produto viralizou no TikTok! Garanta o seu antes que acabe.',
            imageUrl: 'https://picsum.photos/seed/tiktok1/400/300'
        };
    }
  
    return { 
      success: false, 
      error: 'Não foi possível encontrar detalhes para esta URL. Por favor, preencha manualmente.' 
    };
  }
