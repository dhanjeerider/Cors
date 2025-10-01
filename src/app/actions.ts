'use server';

import { z } from 'zod';
import { generateVideoEmbedCode } from '@/ai/flows/generate-video-embed-code';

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
    const { embedCode } = await generateVideoEmbedCode({ videoUrl: validatedFields.data.videoUrl });

    return {
      error: '',
      embedCode,
      videoUrl: validatedFields.data.videoUrl,
    };
  } catch (e: any) {
    console.error(e);
    const errorMessage = e.message || "Failed to generate embed code. Please check the URL and try again.";
    return {
      error: errorMessage,
      embedCode: '',
      videoUrl: '',
    };
  }
}
