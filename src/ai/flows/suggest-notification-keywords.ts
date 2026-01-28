'use server';

/**
 * @fileOverview A flow for suggesting keywords for chat notifications using AI.
 *
 * - suggestNotificationKeywords - A function that suggests keywords for chat notifications.
 * - SuggestNotificationKeywordsInput - The input type for the suggestNotificationKeywords function.
 * - SuggestNotificationKeywordsOutput - The return type for the suggestNotificationKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNotificationKeywordsInputSchema = z.object({
  chatHistory: z
    .string()
    .describe(
      'The recent chat history between the user and the contact, as a string.'
    ),
  userPreferences: z
    .string()
    .describe(
      'The user preferences and interests, as a string.'
    ),
});
export type SuggestNotificationKeywordsInput = z.infer<
  typeof SuggestNotificationKeywordsInputSchema
>;

const SuggestNotificationKeywordsOutputSchema = z.object({
  keywords: z
    .array(z.string())
    .describe(
      'An array of suggested keywords for chat notifications, based on the chat history and user preferences.'
    ),
});
export type SuggestNotificationKeywordsOutput = z.infer<
  typeof SuggestNotificationKeywordsOutputSchema
>;

export async function suggestNotificationKeywords(
  input: SuggestNotificationKeywordsInput
): Promise<SuggestNotificationKeywordsOutput> {
  return suggestNotificationKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNotificationKeywordsPrompt',
  input: {schema: SuggestNotificationKeywordsInputSchema},
  output: {schema: SuggestNotificationKeywordsOutputSchema},
  prompt: `You are an AI assistant helping users prioritize important chat messages by suggesting keywords for notifications.

Analyze the recent chat history and user preferences to identify relevant keywords that the user should be notified about.

Consider the context of the conversation and the user's interests when suggesting keywords.

Chat History: {{{chatHistory}}}
User Preferences: {{{userPreferences}}}

Suggest keywords that are likely to indicate urgent or important communications for the user.

Format the keywords as an array of strings.
`,
});

const suggestNotificationKeywordsFlow = ai.defineFlow(
  {
    name: 'suggestNotificationKeywordsFlow',
    inputSchema: SuggestNotificationKeywordsInputSchema,
    outputSchema: SuggestNotificationKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
