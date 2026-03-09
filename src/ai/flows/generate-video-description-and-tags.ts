'use server';
/**
 * @fileOverview An AI assistant for generating video titles, descriptions, and tags.
 *
 * - generateVideoDescriptionAndTags - A function that handles the generation process.
 * - GenerateVideoDescriptionAndTagsInput - The input type for the generateVideoDescriptionAndTags function.
 * - GenerateVideoDescriptionAndTagsOutput - The return type for the generateVideoDescriptionAndTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateVideoDescriptionAndTagsInputSchema = z.object({
  briefSummary: z
    .string()
    .describe('A brief summary of the video content provided by the creator.'),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional keywords related to the video content.'),
});
export type GenerateVideoDescriptionAndTagsInput = z.infer<
  typeof GenerateVideoDescriptionAndTagsInputSchema
>;

const GenerateVideoDescriptionAndTagsOutputSchema = z.object({
  title: z
    .string()
    .describe('A compelling and engaging title for the video.'),
  description: z
    .string()
    .describe('A detailed and descriptive explanation of the video content.'),
  tags: z
    .array(z.string())
    .describe('A list of relevant tags to improve video discoverability.'),
});
export type GenerateVideoDescriptionAndTagsOutput = z.infer<
  typeof GenerateVideoDescriptionAndTagsOutputSchema
>;

export async function generateVideoDescriptionAndTags(
  input: GenerateVideoDescriptionAndTagsInput
): Promise<GenerateVideoDescriptionAndTagsOutput> {
  return generateVideoDescriptionAndTagsFlow(input);
}

const generateVideoDetailsPrompt = ai.definePrompt({
  name: 'generateVideoDetailsPrompt',
  input: {schema: GenerateVideoDescriptionAndTagsInputSchema},
  output: {schema: GenerateVideoDescriptionAndTagsOutputSchema},
  prompt: `You are an expert content creator and SEO specialist for video platforms like YouTube and TikTok. Your goal is to help a creator make their video highly discoverable and engaging.

Based on the following information, generate a compelling video title, a detailed and descriptive video description, and a list of relevant tags.

Ensure the title is catchy and optimized for search, the description provides ample context and encourages viewers to watch, and the tags cover all relevant aspects to maximize discoverability.

Brief Summary: {{{briefSummary}}}

{{#if keywords}}
Keywords: {{#each keywords}} - {{{this}}}{{/each}}
{{/if}}`,
});

const generateVideoDescriptionAndTagsFlow = ai.defineFlow(
  {
    name: 'generateVideoDescriptionAndTagsFlow',
    inputSchema: GenerateVideoDescriptionAndTagsInputSchema,
    outputSchema: GenerateVideoDescriptionAndTagsOutputSchema,
  },
  async input => {
    const {output} = await generateVideoDetailsPrompt(input);
    return output!;
  }
);
