'use server';

/**
 * @fileOverview A Genkit flow for generating social media content tailored for different platforms.
 *
 * - generatePlatformSpecificContent - A function that generates social media content tailored for different platforms.
 * - GeneratePlatformSpecificContentInput - The input type for the generatePlatformSpecificContent function.
 * - GeneratePlatformSpecificContentOutput - The return type for the generatePlatformSpecificContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlatformSpecificContentInputSchema = z.object({
  topic: z.string().describe('The topic of the social media content.'),
  platform: z.enum([
    'Twitter',
    'LinkedIn',
    'Reddit',
    'Instagram',
    'Facebook',
    'TikTok',
    'YouTube Shorts',
    'Discord',
  ]).describe('The social media platform for which to generate content.'),
  brandVoiceExample: z.string().describe('Example of brand voice to emulate'),
});
export type GeneratePlatformSpecificContentInput = z.infer<typeof GeneratePlatformSpecificContentInputSchema>;

const GeneratePlatformSpecificContentOutputSchema = z.object({
  content: z.string().describe('The generated social media content.'),
});
export type GeneratePlatformSpecificContentOutput = z.infer<typeof GeneratePlatformSpecificContentOutputSchema>;

export async function generatePlatformSpecificContent(
  input: GeneratePlatformSpecificContentInput
): Promise<GeneratePlatformSpecificContentOutput> {
  return generatePlatformSpecificContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlatformSpecificContentPrompt',
  input: {schema: GeneratePlatformSpecificContentInputSchema},
  output: {schema: GeneratePlatformSpecificContentOutputSchema},
  prompt: `You are a social media expert. Generate social media content for the following topic, tailored for the specified platform and brand voice. Make the content engaging, concise, and platform-appropriate. Adhere to the platform's best practices for content format and length. Make sure the content is appropriate given the brand voice.

Topic: {{{topic}}}
Platform: {{{platform}}}
Brand Voice Example: {{{brandVoiceExample}}}

Generated Content:`, // Removed the 'outputFormat' from prompt
});

const generatePlatformSpecificContentFlow = ai.defineFlow(
  {
    name: 'generatePlatformSpecificContentFlow',
    inputSchema: GeneratePlatformSpecificContentInputSchema,
    outputSchema: GeneratePlatformSpecificContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
