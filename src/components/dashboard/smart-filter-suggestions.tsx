'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Bot, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getSmartFilterSuggestions } from '@/app/actions';
import { mockEvents } from '@/lib/data';
import { Badge } from '../ui/badge';

export function SmartFilterSuggestions() {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const content = mockEvents.map(e => `${e.title} (Owner: ${e.owner}, Date: ${e.date})`).join('\n');
      const result = await getSmartFilterSuggestions(content);
      if (result && result.length > 0) {
        setSuggestions(result);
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
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" onClick={handleSuggest}>
          {isLoading ? (
            <Sparkles className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Bot className="mr-2 h-4 w-4" />
          )}
          Smart Filters
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Smart Filter Ideas</DialogTitle>
          <DialogDescription>
            Here are some AI-powered ideas to help you filter and manage your events.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {isLoading ? (
            <div className="flex items-center justify-center p-8">
              <Sparkles className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Badge key={index} variant="secondary" className="text-base px-3 py-1">
                  {suggestion}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
