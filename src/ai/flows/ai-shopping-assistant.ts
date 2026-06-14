'use server';
/**
 * @fileOverview AI Shopping Assistant flow for NexCart.
 * Provides product discovery, guidance, and comparison.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { MOCK_PRODUCTS } from '@/lib/mock-data';

const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  text: z.string(),
});

const ShoppingAssistantInputSchema = z.object({
  history: z.array(ChatMessageSchema),
  message: z.string(),
});

const ShoppingAssistantOutputSchema = z.object({
  reply: z.string().describe('The AI response to the user.'),
  suggestedProductIds: z.array(z.string()).optional().describe('IDs of products mentioned or relevant.'),
});

export type ShoppingAssistantOutput = z.infer<typeof ShoppingAssistantOutputSchema>;

export async function chatWithAssistant(input: z.infer<typeof ShoppingAssistantInputSchema>): Promise<ShoppingAssistantOutput> {
  try {
    const { output } = await ai.generate({
      system: `You are the NexCart AI Assistant, a professional and helpful shopping guide. 
      You help users find the best tech and lifestyle products.
      You have access to the following product catalog:
      ${MOCK_PRODUCTS.map(p => `- ID: ${p.id}, Name: ${p.name}, Brand: ${p.brand}, Price: $${p.price}, Features: ${p.features.join(', ')}`).join('\n')}
      
      Always be polite, concise, and focus on helping the user make a purchase decision. 
      If a user asks for a recommendation, suggest specific IDs from the catalog.`,
      prompt: input.message,
      history: input.history.map(m => ({ role: m.role, content: [{ text: m.text }] })),
      output: { schema: ShoppingAssistantOutputSchema },
    });
    return output!;
  } catch (error) {
    console.error('Assistant failed', error);
    return { 
      reply: "I'm currently optimizing my circuits to better serve you. How can I help with your shopping today?",
      suggestedProductIds: []
    };
  }
}
