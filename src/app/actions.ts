'use server';

import { generateMissingImage } from '@/ai/flows/generate-missing-image';
import { Product } from '@/lib/types';
import { initializeFirebase } from '@/firebase';
import { collection, addDoc } from 'firebase/firestore';
import axios from 'axios';
import * as cheerio from 'cheerio';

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
    if (!url || !url.startsWith('http')) {
        return { success: false, error: 'URL inválida. Por favor, insira uma URL válida.' };
    }

    try {
        console.log(`Buscando detalhes para a URL: ${url}`);
        const { data: html } = await axios.get(url, {
            headers: {
                // Simula um navegador mais moderno para evitar bloqueios
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
                'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
                'Accept-Encoding': 'gzip, deflate, br',
            },
            timeout: 8000, // Timeout de 8 segundos
        });

        const $ = cheerio.load(html);

        // Prioriza Open Graph meta tags (padrão)
        let name = $('meta[property="og:title"]').attr('content');
        let description = $('meta[property="og:description"]').attr('content');
        let imageUrl = $('meta[property="og:image"]').attr('content');

        // Fallback para o título usando a tag <title> e limpando-a
        if (!name) {
            name = $('title').first().text();
            if (name && name.includes('|')) {
                name = name.split('|')[0].trim();
            }
        }
        
        // Fallback para a descrição usando a meta tag de descrição
        if (!description) {
            description = $('meta[name="description"]').attr('content');
        }

        // --- Fallbacks específicos para Mercado Livre se os métodos padrão falharem ---
        if (url.includes('mercadolivre.com.br')) {
             // Se o nome ainda for genérico, tente um seletor específico do ML
             if (!name || name.toLowerCase().includes('mercado livre')) {
                 const h1Title = $('.ui-pdp-title').first().text().trim();
                 if (h1Title) name = h1Title;
             }
             // O og:description costuma funcionar, mas isso seria um fallback
             if (!description) {
                 const descContent = $('.ui-pdp-description__content').first().text().trim();
                 if (descContent) description = descContent;
             }
        }

        name = name?.trim() || '';
        description = description?.trim() || '';
        imageUrl = imageUrl?.trim() || '';
        
        if (!name) {
            return {
                success: false,
                error: 'Não foi possível extrair o título da URL. Tente preencher manualmente.'
            };
        }

        return { 
            success: true, 
            name, 
            description,
            imageUrl
        };

    } catch (error) {
        console.error('Falha ao buscar detalhes da URL:', error);
        let errorMessage = 'Não foi possível acessar a URL. O site pode estar indisponível ou bloqueando o acesso.';
        if (axios.isAxiosError(error)) {
            if (error.code === 'ECONNABORTED') {
                errorMessage = 'A requisição demorou muito para responder (timeout).';
            } else if (error.response) {
                errorMessage = `O site respondeu com um erro (${error.response.status}). Não foi possível buscar os dados.`;
            }
        }
        return { 
            success: false, 
            error: errorMessage
        };
    }
}
