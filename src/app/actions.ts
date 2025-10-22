
'use server';

import { generatePlatformSpecificContent } from '@/ai/flows/generate-platform-specific-content';
import { z } from 'zod';

const liveDemoSchema = z.object({
  prompt: z.string().min(1, "Prompt is required.").max(280, "Prompt is too long."),
  tone: z.string(),
});

type FormState = {
  message: string;
  errors: {
    prompt?: string[];
    tone?: string[];
    _form?: string[];
  } | null;
  content: string | null;
};

export async function generateTweetAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = liveDemoSchema.safeParse({
    prompt: formData.get('prompt'),
    tone: formData.get('tone'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input.',
      errors: validatedFields.error.flatten().fieldErrors,
      content: null,
    };
  }

  const { prompt, tone } = validatedFields.data;

  try {
    const brandVoiceExample = `Emulate a ${tone} tone. Keep it concise and engaging, suitable for Twitter.`;

    const result = await generatePlatformSpecificContent({
      topic: prompt,
      platform: 'Twitter',
      brandVoiceExample,
    });
    
    if (!result.content) {
        return {
            message: 'AI failed to generate content. Please try a different prompt.',
            errors: { _form: ['AI generation failed.'] },
            content: null,
        }
    }

    return {
      message: 'Success',
      errors: null,
      content: result.content,
    };
  } catch (error) {
    console.error('Error in generateTweetAction:', error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      errors: { _form: ['Server error.'] },
      content: null,
    };
  }
}
