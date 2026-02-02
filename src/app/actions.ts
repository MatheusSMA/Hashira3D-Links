'use server';

import { generateMissingImage } from '@/ai/flows/generate-missing-image';

export async function handleGenerateImage(productDescription: string) {
  if (!productDescription) {
    return { error: 'Product description is required to generate an image.' };
  }
  try {
    const result = await generateMissingImage({ productDescription });
    return { imageDataUri: result.imageDataUri };
  } catch (e) {
    console.error(e);
    return { error: 'Failed to generate image. Please try again later.' };
  }
}
