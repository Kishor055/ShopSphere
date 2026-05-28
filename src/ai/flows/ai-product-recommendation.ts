'use server';
/**
 * @fileOverview An AI agent for generating personalized product recommendations.
 *
 * - aiProductRecommendation - A function that handles the product recommendation process.
 * - AiProductRecommendationInput - The input type for the aiProductRecommendation function.
 * - AiProductRecommendationOutput - The return type for the aiProductRecommendation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiProductRecommendationInputSchema = z.object({
  browsingHistory: z.array(
    z.object({
      productId: z.string().describe('The ID of the product browsed.'),
      productName: z.string().describe('The name of the product browsed.'),
      category: z.string().describe('The category of the product browsed.'),
      searchTerms: z.array(z.string()).optional().describe('Search terms used by the user leading to this product.'),
    })
  ).optional().describe('An array of products the user has previously browsed.'),
  currentProductId: z.string().optional().describe('The ID of the product currently being viewed by the user, if applicable.'),
});
export type AiProductRecommendationInput = z.infer<typeof AiProductRecommendationInputSchema>;

const AiProductRecommendationOutputSchema = z.object({
  recommendedProducts: z.array(
    z.object({
      productId: z.string().describe('The ID of the recommended product.'),
      productName: z.string().describe('The name of the recommended product.'),
      reasonForRecommendation: z.string().describe('A brief explanation of why this product is recommended.'),
    })
  ).describe('A list of recommended products with reasons for each recommendation.'),
});
export type AiProductRecommendationOutput = z.infer<typeof AiProductRecommendationOutputSchema>;

export async function aiProductRecommendation(input: AiProductRecommendationInput): Promise<AiProductRecommendationOutput> {
  try {
    return await aiProductRecommendationFlow(input);
  } catch (error) {
    console.warn('AI Recommendation service unavailable, returning empty results.', error);
    return { recommendedProducts: [] };
  }
}

const prompt = ai.definePrompt({
  name: 'aiProductRecommendationPrompt',
  input: { schema: AiProductRecommendationInputSchema },
  output: { schema: AiProductRecommendationOutputSchema },
  prompt: `You are an AI product recommendation engine for an e-commerce platform called ChartHub.
Your goal is to suggest personalized products to the user based on their past browsing history and, if applicable, the product they are currently viewing.

Consider the user's browsing patterns, categories of interest, and specific items they have looked at to provide highly relevant recommendations.

User's browsing history:
{{#if browsingHistory}}
  {{#each browsingHistory}}
    - Product ID: {{{productId}}}
      Product Name: {{{productName}}}
      Category: {{{category}}}
      Search Terms: {{#each searchTerms}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  {{/each}}
{{else}}
  No browsing history available.
{{/if}}

{{#if currentProductId}}
  User is currently viewing product with ID: {{{currentProductId}}}.
  Provide recommendations that are similar to this product or complement it.
{{/if}}

Based on the above information, generate a list of up to 5 recommended products. For each recommendation, provide a brief, compelling reason why it's recommended.

Ensure the output is in the specified JSON format.`,
});

const aiProductRecommendationFlow = ai.defineFlow(
  {
    name: 'aiProductRecommendationFlow',
    inputSchema: AiProductRecommendationInputSchema,
    outputSchema: AiProductRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate product recommendations.');
    }
    return output;
  }
);
