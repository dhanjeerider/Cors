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
  videoUrl: z.string().describe('The URL of the video to embed.'),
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
  prompt: `You are an expert in generating video embed code. Given a video URL, generate the appropriate <iframe> tag to embed the video.

Video URL: {{{videoUrl}}}

The iframe should have sandbox attributes to allow scripts and same-origin policies. It should also be allowed to go fullscreen. The width and height should be set to 100%.

Please return only the <iframe> tag.

Example:
<iframe width="100%" height="100%" sandbox="allow-scripts allow-same-origin" allowfullscreen src="{{{videoUrl}}}"></iframe>`,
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
