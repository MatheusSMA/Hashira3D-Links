'use server';

import { generateMissingImage } from '@/ai/flows/generate-missing-image';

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
