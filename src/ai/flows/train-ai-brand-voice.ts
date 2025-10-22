'use server';
/**
 * @fileOverview An AI agent for training the AI on a brand voice.
 *
 * - trainAIBrandVoice - A function that handles the brand voice training process.
 * - TrainAIBrandVoiceInput - The input type for the trainAIBrandVoice function.
 * - TrainAIBrandVoiceOutput - The return type for the trainAIBrandVoice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrainAIBrandVoiceInputSchema = z.object({
  samplePosts: z
    .string()
    .describe(
      'Sample posts to train the AI on the brand voice.  This should be a list of posts, separated by newlines.'
    ),
});
export type TrainAIBrandVoiceInput = z.infer<typeof TrainAIBrandVoiceInputSchema>;

const TrainAIBrandVoiceOutputSchema = z.object({
  brandVoiceSummary: z.string().describe('A summary of the brand voice.'),
});
export type TrainAIBrandVoiceOutput = z.infer<typeof TrainAIBrandVoiceOutputSchema>;

export async function trainAIBrandVoice(
  input: TrainAIBrandVoiceInput
): Promise<TrainAIBrandVoiceOutput> {
  return trainAIBrandVoiceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'trainAIBrandVoicePrompt',
  input: {schema: TrainAIBrandVoiceInputSchema},
  output: {schema: TrainAIBrandVoiceOutputSchema},
  prompt: `You are an expert social media manager. You are training an AI on a brand voice.  Here are some sample posts:

{{samplePosts}}

Summarize the brand voice in a few sentences.  Consider the tone, style, vocabulary, and topics covered.`,
});

const trainAIBrandVoiceFlow = ai.defineFlow(
  {
    name: 'trainAIBrandVoiceFlow',
    inputSchema: TrainAIBrandVoiceInputSchema,
    outputSchema: TrainAIBrandVoiceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
