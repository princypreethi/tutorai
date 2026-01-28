'use server';

/**
 * @fileOverview Recommends the best tutor for a student based on their preferences,
 * session feedback, and tutor details like availability and ratings.
 *
 * - recommendBestTutor - A function that recommends the best tutor.
 * - RecommendBestTutorInput - The input type for the recommendBestTutor function.
 * - RecommendBestTutorOutput - The return type for the recommendBestTutor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendBestTutorInputSchema = z.object({
  studentPreferences: z
    .string()
    .describe('The preferences of the student, including subjects and preferred teaching styles.'),
  sessionFeedback: z
    .string()
    .describe('Feedback from previous tutoring sessions, including what worked and what did not.'),
  tutorDetails: z
    .string()
    .describe(
      'Details about available tutors, including their subjects, availability, ratings, and hourly rates.'
    ),
});
export type RecommendBestTutorInput = z.infer<typeof RecommendBestTutorInputSchema>;

const RecommendBestTutorOutputSchema = z.object({
  recommendedTutor: z
    .string()
    .describe('The name and a brief description of the recommended tutor.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});
export type RecommendBestTutorOutput = z.infer<typeof RecommendBestTutorOutputSchema>;

export async function recommendBestTutor(input: RecommendBestTutorInput): Promise<RecommendBestTutorOutput> {
  return recommendBestTutorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendBestTutorPrompt',
  input: {schema: RecommendBestTutorInputSchema},
  output: {schema: RecommendBestTutorOutputSchema},
  prompt: `You are an AI tutor recommendation system.

  Based on the student's preferences, session feedback, and tutor details, recommend the best tutor for the student.

  Student Preferences: {{{studentPreferences}}}
  Session Feedback: {{{sessionFeedback}}}
  Tutor Details: {{{tutorDetails}}}

  Output the recommended tutor's name and a brief description, as well as the reasoning behind the recommendation.
  Consider availability and rating when considering recommendations.
  \n`,
});

const recommendBestTutorFlow = ai.defineFlow(
  {
    name: 'recommendBestTutorFlow',
    inputSchema: RecommendBestTutorInputSchema,
    outputSchema: RecommendBestTutorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
