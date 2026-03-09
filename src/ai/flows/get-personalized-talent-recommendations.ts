'use server';
/**
 * @fileOverview A Genkit flow for generating personalized talent and class recommendations.
 *
 * - getPersonalizedTalentRecommendations - A function that handles the personalized recommendations process.
 * - GetPersonalizedTalentRecommendationsInput - The input type for the getPersonalizedTalentRecommendations function.
 * - GetPersonalizedTalentRecommendationsOutput - The return type for the getPersonalizedTalentRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetPersonalizedTalentRecommendationsInputSchema = z.object({
  userId: z.string().describe('The ID of the user requesting recommendations.'),
  viewingHistory: z
    .array(
      z.object({
        videoId: z.string().optional().describe('ID of the video viewed.'),
        creatorId: z.string().optional().describe('ID of the creator whose video was viewed.'),
        category: z.string().optional().describe('Category of the content viewed.'),
        timestamp: z.string().optional().describe('Timestamp of the viewing event.'),
      })
    )
    .describe('A list of videos and content categories the user has recently viewed.'),
  interactionHistory: z
    .array(
      z.object({
        entityId: z.string().describe('ID of the entity interacted with (video, class, creator).'),
        type: z
          .enum(['like', 'comment', 'enroll', 'follow', 'hire_request'])
          .describe('Type of interaction.'),
        timestamp: z.string().optional().describe('Timestamp of the interaction event.'),
      })
    )
    .describe('A list of user interactions like likes, comments, enrollments, follows, or hire requests.'),
  userPreferences: z
    .array(z.string())
    .optional()
    .describe('Explicit categories or talents the user has expressed interest in.'),
});
export type GetPersonalizedTalentRecommendationsInput = z.infer<
  typeof GetPersonalizedTalentRecommendationsInputSchema
>;

const GetPersonalizedTalentRecommendationsOutputSchema = z.object({
  recommendedTalentCreators: z
    .array(
      z.object({
        creatorId: z.string().describe('The ID of the recommended talent creator.'),
        name: z.string().describe('The name of the recommended talent creator.'),
        category: z.string().describe('The primary talent category of the creator.'),
        reason: z
          .string()
          .optional()
          .describe('A brief explanation for why this creator is recommended.'),
      })
    )
    .describe('A list of recommended talent creators.'),
  recommendedOnlineClasses: z
    .array(
      z.object({
        classId: z.string().describe('The ID of the recommended online class.'),
        title: z.string().describe('The title of the recommended class.'),
        creatorName: z.string().describe('The name of the creator offering the class.'),
        category: z.string().describe('The category of the class.'),
        reason: z
          .string()
          .optional()
          .describe('A brief explanation for why this class is recommended.'),
      })
    )
    .describe('A list of recommended online classes.'),
});
export type GetPersonalizedTalentRecommendationsOutput = z.infer<
  typeof GetPersonalizedTalentRecommendationsOutputSchema
>;

export async function getPersonalizedTalentRecommendations(
  input: GetPersonalizedTalentRecommendationsInput
): Promise<GetPersonalizedTalentRecommendationsOutput> {
  return getPersonalizedTalentRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTalentRecommendationsPrompt',
  input: {schema: GetPersonalizedTalentRecommendationsInputSchema},
  output: {schema: GetPersonalizedTalentRecommendationsOutputSchema},
  prompt: `You are an expert recommendation engine for a talent marketplace called TalentHub. Your task is to analyze a user's viewing and interaction history, along with their explicit preferences, to provide personalized recommendations for Talent Creators and online classes.

Consider the following information about the user:

User ID: {{{userId}}}

Viewing History:
{{#each viewingHistory}}- Video ID: {{videoId}}, Creator ID: {{creatorId}}, Category: {{category}}, Viewed at: {{timestamp}}
{{/each}}
{{#unless viewingHistory}}No viewing history available.
{{/unless}}

Interaction History:
{{#each interactionHistory}}- Entity ID: {{entityId}}, Type: {{type}}, Interacted at: {{timestamp}}
{{/each}}
{{#unless interactionHistory}}No interaction history available.
{{/unless}}

User Preferences:
{{#if userPreferences}}{{#each userPreferences}}- {{this}}
{{/each}}{{else}}No explicit preferences.
{{/if}}

Based on this data, recommend up to 5 relevant Talent Creators and up to 5 relevant online classes. For each recommendation, provide a brief reason why it is suitable for the user, aligning with their demonstrated interests.

Ensure the output strictly adheres to the provided JSON schema for recommendedTalentCreators and recommendedOnlineClasses.`,
});

const getPersonalizedTalentRecommendationsFlow = ai.defineFlow(
  {
    name: 'getPersonalizedTalentRecommendationsFlow',
    inputSchema: GetPersonalizedTalentRecommendationsInputSchema,
    outputSchema: GetPersonalizedTalentRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
