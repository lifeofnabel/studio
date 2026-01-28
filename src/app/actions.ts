'use server';

import { suggestNotificationKeywords } from '@/ai/flows/suggest-notification-keywords';

export async function getKeywordSuggestions(chatHistory: string, userPreferences: string) {
  try {
    const result = await suggestNotificationKeywords({ chatHistory, userPreferences });
    return result.keywords;
  } catch (error) {
    console.error("Error in getKeywordSuggestions:", error);
    return null;
  }
}
