'use server';

/**
 * @fileOverview Provides AI-suggested smart filters for content management.
 *
 * - suggestSmartFilters - A function that suggests smart filters based on user input.
 * - SuggestSmartFiltersInput - The input type for the suggestSmartFilters function.
 * - SuggestSmartFiltersOutput - The return type for the suggestSmartFilters function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSmartFiltersInputSchema = z.object({
  content: z
    .string()
    .describe('The content for which to suggest smart filters.'),
});
export type SuggestSmartFiltersInput = z.infer<typeof SuggestSmartFiltersInputSchema>;

const SuggestSmartFiltersOutputSchema = z.object({
  filters: z
    .array(z.string())
    .describe('An array of suggested smart filters for the content.'),
});
export type SuggestSmartFiltersOutput = z.infer<typeof SuggestSmartFiltersOutputSchema>;

export async function suggestSmartFilters(
  input: SuggestSmartFiltersInput
): Promise<SuggestSmartFiltersOutput> {
  return suggestSmartFiltersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSmartFiltersPrompt',
  input: {schema: SuggestSmartFiltersInputSchema},
  output: {schema: SuggestSmartFiltersOutputSchema},
  prompt: `You are an AI assistant helping users manage information overload.

  Given the following content, suggest a list of smart filters that the user can use to efficiently manage and focus on relevant topics.

  Content: {{{content}}}

  Filters:`,
});

const suggestSmartFiltersFlow = ai.defineFlow(
  {
    name: 'suggestSmartFiltersFlow',
    inputSchema: SuggestSmartFiltersInputSchema,
    outputSchema: SuggestSmartFiltersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
