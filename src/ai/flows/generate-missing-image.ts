'use server';

/**
 * @fileOverview Flow to generate a missing image for a product using generative AI.
 *
 * - generateMissingImage - A function that generates an image based on the product description.
 * - GenerateMissingImageInput - The input type for the generateMissingImage function.
 * - GenerateMissingImageOutput - The return type for the generateMissingImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMissingImageInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product to generate an image for.'),
});
export type GenerateMissingImageInput = z.infer<typeof GenerateMissingImageInputSchema>;

const GenerateMissingImageOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'A photo of the product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
});
export type GenerateMissingImageOutput = z.infer<typeof GenerateMissingImageOutputSchema>;

export async function generateMissingImage(
  input: GenerateMissingImageInput
): Promise<GenerateMissingImageOutput> {
  return generateMissingImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMissingImagePrompt',
  input: {schema: GenerateMissingImageInputSchema},
  output: {schema: GenerateMissingImageOutputSchema},
  prompt: `You are an AI assistant that generates images for products sold by Hashira3D, a 3D printing store.

  The images you generate must match the style of the store: 
  - Primary color: #ff8901
  - Background color: Dark gray (#28282B)
  - Accent color: #f23400
  - Headline font: 'Space Grotesk' sans-serif
  - Body font: 'Inter'
  - Minimalist, custom-designed icons related to 3D printing and e-commerce
  - Grid-based layout
  - Subtle hover effects

  Generate an image for the following product description: {{{productDescription}}}`,
});

const generateMissingImageFlow = ai.defineFlow(
  {
    name: 'generateMissingImageFlow',
    inputSchema: GenerateMissingImageInputSchema,
    outputSchema: GenerateMissingImageOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: prompt(input).prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    return {imageDataUri: media.url!};
  }
);
