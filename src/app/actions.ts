'use server';

import { generateVideoEmbedCode } from '@/ai/flows/generate-video-embed-code';
import { z } from 'zod';

const VideoUrlSchema = z.object({
  videoUrl: z.string().url({ message: "Please enter a valid URL." }),
});

export async function processVideoUrl(prevState: any, formData: FormData) {
  const validatedFields = VideoUrlSchema.safeParse({
    videoUrl: formData.get('videoUrl'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.videoUrl?.[0] || 'Invalid input.',
      embedCode: '',
      videoUrl: '',
    };
  }

  try {
    const { embedCode } = await generateVideoEmbedCode({
      videoUrl: validatedFields.data.videoUrl,
    });
    return {
      error: '',
      embedCode,
      videoUrl: validatedFields.data.videoUrl,
    };
  } catch (e) {
    console.error(e);
    return {
      error: 'Failed to generate embed code. Please check the URL and try again.',
      embedCode: '',
      videoUrl: '',
    };
  }
}
