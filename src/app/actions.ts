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
  
    if (url.includes('makerworld.com/en/models/12345')) {
      return { 
          success: true, 
          name: 'Dragão de Cristal Articulado', 
          description: 'Um impressionante dragão articulado que pode ser impresso sem suportes. Perfeito para decoração ou como um brinquedo.',
          imageUrl: 'https://picsum.photos/seed/m-dragon1/400/300' 
      };
    }
    if (url.includes('makerworld.com/en/models/11111')) {
      return { 
          success: true, 
          name: 'Barco Benchy',
          description: 'O clássico barco de teste de impressão 3D, perfeito para calibrar sua impressora e exibir suas capacidades.',
          imageUrl: 'https://picsum.photos/seed/m-benchy/400/300'
      };
    }
  
    return { 
      success: false, 
      error: 'Não foi possível encontrar detalhes para esta URL. Por favor, preencha manually.' 
    };
  }
