'use server';
/**
 * @fileOverview A content repurposing AI agent.
 *
 * - repurposeContent - A function that handles the content repurposing process.
 * - RepurposeContentInput - The input type for the repurposeContent function.
 * - RepurposeContentOutput - The return type for the repurposeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RepurposeContentInputSchema = z.object({
  content: z
    .string()
    .describe('The existing content to repurpose. This could be a blog post, video script, etc.'),
  platform: z
    .string()
    .describe(
      'The social media platform to repurpose the content for (e.g., Twitter, LinkedIn, Instagram).'
    ),
  tone: z.string().describe('The desired tone of the repurposed content (e.g., professional, casual, funny).'),
});
export type RepurposeContentInput = z.infer<typeof RepurposeContentInputSchema>;

const RepurposeContentOutputSchema = z.object({
  repurposedContent: z.string().describe('The repurposed content, optimized for the specified platform.'),
});
export type RepurposeContentOutput = z.infer<typeof RepurposeContentOutputSchema>;

export async function repurposeContent(input: RepurposeContentInput): Promise<RepurposeContentOutput> {
  return repurposeContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'repurposeContentPrompt',
  input: {schema: RepurposeContentInputSchema},
  output: {schema: RepurposeContentOutputSchema},
  prompt: `You are an expert social media manager. You are repurposing existing content for a specific social media platform.

Existing Content: {{{content}}}
Platform: {{{platform}}}
Tone: {{{tone}}}

Repurposed Content:`,
});

const repurposeContentFlow = ai.defineFlow(
  {
    name: 'repurposeContentFlow',
    inputSchema: RepurposeContentInputSchema,
    outputSchema: RepurposeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
