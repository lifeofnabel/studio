'use client';

import { useTheme, type Theme } from '@/contexts/theme-context';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { useUser } from '@/contexts/user-context';

const availableThemes: { name: string; class: Theme; color: string }[] = [
  { name: 'Rose', class: 'theme-rose', color: 'bg-[#e11d48]' },
  { name: 'Ocean', class: 'theme-ocean', color: 'bg-[#0891b2]' },
  { name: 'Forest', class: 'theme-forest', color: 'bg-[#15803d]' },
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const user = useUser();

  if (!user) return null;

  const defaultTheme: { name: string; class: Theme; color: string } = {
    name: 'Default',
    class: user === 'Her' ? 'theme-her' : 'theme-him',
    color: user === 'Her' ? 'bg-her-primary' : 'bg-him-primary',
  };

  const themes = [defaultTheme, ...availableThemes];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Appearance</CardTitle>
        <CardDescription>
          Customize the look and feel of the app for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {themes.map(t => (
            <div key={t.class} className="flex flex-col items-center gap-2">
              <Button
                variant="outline"
                className={cn(
                  'w-full h-16 flex items-center justify-center relative border-2',
                  {
                    'border-primary': theme === t.class,
                    'border-transparent': theme !== t.class,
                  }
                )}
                onClick={() => setTheme(t.class)}
              >
                <div className={cn('w-10 h-10 rounded-full', t.color)} />
                {theme === t.class && (
                  <div className="absolute top-1 right-1 bg-primary text-primary-foreground rounded-full p-0.5">
                    <Check className="h-3 w-3" />
                  </div>
                )}
              </Button>
              <span className="text-sm text-muted-foreground">{t.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
