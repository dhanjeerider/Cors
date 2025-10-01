'use server';

/**
 * @fileOverview Generates video embed code for a given video URL, bypassing CORS restrictions.
 *
 * - generateVideoEmbedCode - A function that generates the video embed code.
 * - GenerateVideoEmbedCodeInput - The input type for the generateVideoEmbedCode function.
 * - GenerateVideoEmbedCodeOutput - The return type for the generateVideoEmbedCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoEmbedCodeInputSchema = z.object({
  videoUrl: z.string().url().describe('The URL of the video to embed.'),
});
export type GenerateVideoEmbedCodeInput = z.infer<typeof GenerateVideoEmbedCodeInputSchema>;

const GenerateVideoEmbedCodeOutputSchema = z.object({
  embedCode: z.string().describe('The generated video embed code.'),
});
export type GenerateVideoEmbedCodeOutput = z.infer<typeof GenerateVideoEmbedCodeOutputSchema>;

export async function generateVideoEmbedCode(input: GenerateVideoEmbedCodeInput): Promise<GenerateVideoEmbedCodeOutput> {
  return generateVideoEmbedCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateVideoEmbedCodePrompt',
  input: {schema: GenerateVideoEmbedCodeInputSchema},
  output: {schema: GenerateVideoEmbedCodeOutputSchema},
  prompt: `You are an expert in generating video embed code. Given a video URL, generate the appropriate <video> tag to embed the video, ensuring CORS is bypassed by using "crossorigin=\"anonymous\"".

Video URL: {{{videoUrl}}}

Please return only the <video> tag.

Example:
<video width=\"640\" height=\"360\" controls crossorigin=\"anonymous\" src=\"{{{videoUrl}}}\"></video>`,
});

const generateVideoEmbedCodeFlow = ai.defineFlow(
  {
    name: 'generateVideoEmbedCodeFlow',
    inputSchema: GenerateVideoEmbedCodeInputSchema,
    outputSchema: GenerateVideoEmbedCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
