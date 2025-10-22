
'use server';
/**
 * @fileOverview A Genkit flow for generating a unique user avatar.
 *
 * - generateUserAvatar - A function that creates a personalized avatar image.
 * - GenerateUserAvatarInput - The input type for the generateUserAvatar function.
 * - GenerateUserAvatarOutput - The output type for the generateUserAvatar function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateUserAvatarInputSchema = z.object({
  initials: z.string().describe('The initials of the user (e.g., "JD").'),
  colorTheme: z
    .string()
    .describe(
      'A simple color theme description (e.g., "blue and orange", "pastel gradients").'
    ),
});
export type GenerateUserAvatarInput = z.infer<
  typeof GenerateUserAvatarInputSchema
>;

const GenerateUserAvatarOutputSchema = z.object({
  avatarDataUri: z
    .string()
    .describe('The generated avatar image as a base64 data URI.'),
});
export type GenerateUserAvatarOutput = z.infer<
  typeof GenerateUserAvatarOutputSchema
>;

export async function generateUserAvatar(
  input: GenerateUserAvatarInput
): Promise<GenerateUserAvatarOutput> {
  return generateUserAvatarFlow(input);
}

const generateUserAvatarFlow = ai.defineFlow(
  {
    name: 'generateUserAvatarFlow',
    inputSchema: GenerateUserAvatarInputSchema,
    outputSchema: GenerateUserAvatarOutputSchema,
  },
  async (input) => {
    // This prompt is a simple string now, directly used for image generation.
    const prompt = `Generate a visually appealing, minimalist, abstract avatar suitable for a user profile.

    **Instructions:**
    1.  The design should be inspired by the user's initials: ${input.initials}. Do NOT explicitly write the letters. Use their shapes as an abstract theme.
    2.  Use the following color theme: ${input.colorTheme}.
    3.  The style should be modern, clean, and resemble a "snap-style" or geometric logo. Avoid realistic imagery.
    4.  The output MUST be a square image.
    
    Return the result as a single image.`;

    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
    });

    if (!media.url) {
      throw new Error('Image generation failed to produce a data URI.');
    }

    return {
      avatarDataUri: media.url,
    };
  }
);
