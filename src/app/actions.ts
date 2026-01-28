'use server';

import { suggestNotificationKeywords } from '@/ai/flows/suggest-notification-keywords';
import { suggestSmartFilters } from '@/ai/flows/suggest-smart-filters';

export async function getKeywordSuggestions(chatHistory: string, userPreferences: string) {
  try {
    const result = await suggestNotificationKeywords({ chatHistory, userPreferences });
    return result.keywords;
  } catch (error) {
    console.error("Error in getKeywordSuggestions:", error);
    return null;
  }
}

export async function getSmartFilterSuggestions(content: string) {
    try {
        const result = await suggestSmartFilters({ content });
        return result.filters;
    } catch (error) {
        console.error("Error in getSmartFilterSuggestions:", error);
        return null;
    }
}
