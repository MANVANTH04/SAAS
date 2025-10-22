'use server';

/**
 * @fileOverview This file defines a Genkit flow for automating engagement responses
 * with sentiment detection.
 *
 * - automateEngagementResponses - A function that automates responses to
 *   comments and DMs with sentiment detection.
 * - AutomateEngagementResponsesInput - The input type for the
 *   automateEngagementResponses function.
 * - AutomateEngagementResponsesOutput - The output type for the
 *   automateEngagementResponses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateEngagementResponsesInputSchema = z.object({
  comment: z
    .string()
    .describe('The comment or message to analyze and respond to.'),
  tone: z
    .string()
    .default('neutral')
    .describe(
      'The desired tone for the response (e.g., friendly, professional, helpful).'
    ),
});
export type AutomateEngagementResponsesInput = z.infer<
  typeof AutomateEngagementResponsesInputSchema
>;

const AutomateEngagementResponsesOutputSchema = z.object({
  sentiment: z
    .string()
    .describe('The sentiment of the comment (positive, negative, neutral).'),
  response: z.string().describe('The AI-generated response to the comment.'),
});
export type AutomateEngagementResponsesOutput = z.infer<
  typeof AutomateEngagementResponsesOutputSchema
>;

export async function automateEngagementResponses(
  input: AutomateEngagementResponsesInput
): Promise<AutomateEngagementResponsesOutput> {
  return automateEngagementResponsesFlow(input);
}

const automateEngagementResponsesPrompt = ai.definePrompt({
  name: 'automateEngagementResponsesPrompt',
  input: {schema: AutomateEngagementResponsesInputSchema},
  output: {schema: AutomateEngagementResponsesOutputSchema},
  prompt: `You are an AI assistant designed to respond to social media comments and direct messages.

  Analyze the sentiment of the following comment and generate an appropriate response with the specified tone.
  Return the sentiment of the comment (positive, negative, or neutral) and the response.

  Comment: {{{comment}}}
  Tone: {{{tone}}}

  Sentiment: 
  Response: `,
});

const automateEngagementResponsesFlow = ai.defineFlow(
  {
    name: 'automateEngagementResponsesFlow',
    inputSchema: AutomateEngagementResponsesInputSchema,
    outputSchema: AutomateEngagementResponsesOutputSchema,
  },
  async input => {
    const {output} = await automateEngagementResponsesPrompt(input);
    return output!;
  }
);
