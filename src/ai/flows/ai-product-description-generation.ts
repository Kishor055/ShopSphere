'use server';
/**
 * @fileOverview An AI agent for generating clear and engaging product descriptions.
 *
 * - aiProductDescriptionGeneration - A function that handles the product description generation process.
 * - AiProductDescriptionGenerationInput - The input type for the aiProductDescriptionGeneration function.
 * - AiProductDescriptionGenerationOutput - The return type for the aiProductDescriptionGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProductDescriptionGenerationInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().describe('The category the product belongs to (e.g., "Electronics", "Apparel").'),
  brand: z.string().describe('The brand of the product.'),
  keyFeatures: z.array(z.string()).describe('A list of key features or benefits of the product.'),
  targetAudience: z.string().describe('The primary target audience for the product.'),
  keywords: z.array(z.string()).describe('A list of important keywords to include naturally in the description.'),
});
export type AiProductDescriptionGenerationInput = z.infer<typeof AiProductDescriptionGenerationInputSchema>;

const AiProductDescriptionGenerationOutputSchema = z.object({
  description: z.string().describe('The generated product description, formatted as a clear and engaging paragraph.'),
});
export type AiProductDescriptionGenerationOutput = z.infer<typeof AiProductDescriptionGenerationOutputSchema>;

export async function aiProductDescriptionGeneration(
  input: AiProductDescriptionGenerationInput
): Promise<AiProductDescriptionGenerationOutput> {
  try {
    return await aiProductDescriptionGenerationFlow(input);
  } catch (error) {
    console.warn('AI Description service unavailable, using fallback.', error);
    return { description: `Premium ${input.productName} by ${input.brand}. Featuring ${input.keyFeatures.join(', ')}.` };
  }
}

const aiProductDescriptionGenerationPrompt = ai.definePrompt({
  name: 'aiProductDescriptionGenerationPrompt',
  input: {schema: AiProductDescriptionGenerationInputSchema},
  output: {schema: AiProductDescriptionGenerationOutputSchema},
  prompt: `You are a professional e-commerce copywriter tasked with generating a clear, engaging, and persuasive product description.
Your goal is to highlight the product's benefits and features, speak directly to the target audience, and naturally incorporate provided keywords.

Generate a compelling product description based on the following information:

Product Name: {{{productName}}}
Category: {{{category}}}
Brand: {{{brand}}}
Key Features:
{{#each keyFeatures}}
- {{{this}}}
{{/each}}
Target Audience: {{{targetAudience}}}
Keywords to include: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Ensure the description is well-structured, easy to read, and drives interest. Focus on how the product solves a problem or enhances the user's life.`,
});

const aiProductDescriptionGenerationFlow = ai.defineFlow(
  {
    name: 'aiProductDescriptionGenerationFlow',
    inputSchema: AiProductDescriptionGenerationInputSchema,
    outputSchema: AiProductDescriptionGenerationOutputSchema,
  },
  async input => {
    const {output} = await aiProductDescriptionGenerationPrompt(input);
    return output!;
  }
);
