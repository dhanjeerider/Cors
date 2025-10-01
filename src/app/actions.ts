'use server';

import { generateVideoEmbedCode } from '@/ai/flows/generate-video-embed-code';
import { getFirestore, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import { z } from 'zod';
import { getAuth } from 'firebase/auth';

const VideoUrlSchema = z.object({
  videoUrl: z.string().url({ message: "Please enter a valid URL." }),
});

export async function processVideoUrl(prevState: any, formData: FormData) {
  const validatedFields = VideoUrlSchema.safeParse({
    videoUrl: formData.get('videoUrl'),
  });
  
  const userId = formData.get('userId') as string;

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.videoUrl?.[0] || 'Invalid input.',
      embedCode: '',
      videoUrl: '',
    };
  }
  
  if (!userId) {
    return {
      error: 'User not authenticated. Please refresh and try again.',
      embedCode: '',
      videoUrl: '',
    };
  }

  try {
    const { embedCode } = await generateVideoEmbedCode({
      videoUrl: validatedFields.data.videoUrl,
    });

    const { firestore } = initializeFirebase();
    // This creates a new random ID for each document.
    const videoId = doc(collection(firestore, `users/${userId}/proxiedVideos`)).id;
    const proxiedVideoRef = doc(firestore, `users/${userId}/proxiedVideos`, videoId);

    const newProxiedVideo = {
      id: videoId,
      originalUrl: validatedFields.data.videoUrl,
      proxiedUrl: validatedFields.data.videoUrl, // In this case, it's the same
      embedCode: embedCode,
      createdAt: serverTimestamp(),
    };

    // Not awaiting this intentionally to make UI faster
    setDoc(proxiedVideoRef, newProxiedVideo).catch(e => {
        console.error("Failed to save video to firestore", e);
        // We can choose to not block the user on this error.
    });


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
