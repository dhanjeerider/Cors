'use server';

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
    // The 'proxied' URL will be handled by the iframe's src attribute pointing to our new API route.
    const proxiedUrl = `/api/proxy?url=${encodeURIComponent(validatedFields.data.videoUrl)}`;
    const embedCode = `<iframe width="100%" height="100%" sandbox="allow-scripts allow-same-origin" allowfullscreen src="${proxiedUrl}"></iframe>`;

    return {
      error: '',
      embedCode,
      videoUrl: validatedFields.data.videoUrl,
    };
  } catch (e: any) {
    console.error(e);
    const errorMessage = e.message || "Failed to process URL. Please check the URL and try again.";
    return {
      error: errorMessage,
      embedCode: '',
      videoUrl: '',
    };
  }
}
