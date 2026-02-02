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
    .describe('A descrição do produto para o qual gerar uma imagem.'),
});
export type GenerateMissingImageInput = z.infer<typeof GenerateMissingImageInputSchema>;

const GenerateMissingImageOutputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "Uma foto do produto, como um URI de dados que deve incluir um tipo MIME e usar codificação Base64. Formato esperado: 'data:<mimetype>;base64,<encoded_data>'."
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
  prompt: `Você é um assistente de IA que gera imagens para produtos vendidos pela Hashira3D, uma loja de impressão 3D.

  As imagens que você gera devem corresponder ao estilo da loja: 
  - Cor primária: #ff8901
  - Cor de fundo: Cinza escuro (#28282B)
  - Cor de destaque: #f23400
  - Fonte do título: 'Space Grotesk' sans-serif
  - Fonte do corpo: 'Inter'
  - Ícones minimalistas e personalizados relacionados à impressão 3D e e-commerce
  - Layout baseado em grade
  - Efeitos sutis de hover

  Gere uma imagem para a seguinte descrição de produto: {{{productDescription}}}`,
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
