'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Bot, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getKeywordSuggestions, getSmartFilterSuggestions } from '@/app/actions';
import { mockMessages } from '@/lib/data';

export function NotificationSettings() {
  const [mode, setMode] = useState('always');
  const [keywords, setKeywords] = useState('dringend, uni, bitte');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSuggestKeywords = async () => {
    setIsLoading(true);
    try {
        const chatHistory = mockMessages.map(m => `${m.senderId === 'user_her' ? 'Her' : 'Him'}: ${m.text}`).join('\n');
        const userPreferences = 'Prefers to be notified about urgent matters, university-related topics, and polite requests.';
        const suggestions = await getKeywordSuggestions(chatHistory, userPreferences);
        if (suggestions && suggestions.length > 0) {
            setKeywords(suggestions.join(', '));
            toast({
                title: 'Suggestions Generated',
                description: 'New notification keywords have been suggested by AI.',
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Uh oh!',
                description: 'AI could not generate suggestions. Please try again.',
            });
        }
    } catch (error) {
         toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to get suggestions from AI.',
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose how you receive chat notifications.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Notification Mode</Label>
          <RadioGroup value={mode} onValueChange={setMode} className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="off" id="r1" />
              <Label htmlFor="r1">Off</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="always" id="r2" />
              <Label htmlFor="r2">Always</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="keyword" id="r3" />
              <Label htmlFor="r3">Keyword-only</Label>
            </div>
          </RadioGroup>
        </div>

        {mode === 'keyword' && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="keywords">Notification Keywords</Label>
              <Button variant="ghost" size="sm" onClick={handleSuggestKeywords} disabled={isLoading}>
                 {isLoading ? (
                    <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Bot className="mr-2 h-4 w-4" />
                )}
                Suggest
              </Button>
            </div>
            <Textarea
              id="keywords"
              placeholder="Enter keywords separated by commas..."
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              You will only be notified if a message contains one of these keywords.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
