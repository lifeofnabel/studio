'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCountdown } from '@/hooks/use-countdown';
import { type Event } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface CountdownCardProps {
  event: Event;
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl font-bold tabular-nums tracking-tighter">{String(value).padStart(2, '0')}</span>
      <span className="text-xs uppercase text-muted-foreground">{label}</span>
    </div>
  );
}

export function CountdownCard({ event }: CountdownCardProps) {
  const [days, hours, minutes, seconds] = useCountdown(event.date);

  const ownerColorClass = {
    'Her': 'bg-her-primary-bg border-her-primary/50 hover:border-her-primary',
    'Him': 'bg-him-primary-bg border-him-primary/50 hover:border-him-primary',
    'Shared': 'bg-shared-primary-bg border-shared-primary/50 hover:border-shared-primary',
  };

  return (
    <Card className={cn("w-full transition-all duration-300", ownerColorClass[event.owner])}>
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-xl">{event.title}</CardTitle>
        <CardDescription>{format(new Date(event.date), 'PPP')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-around text-center">
          <TimeUnit value={days} label="Days" />
          <TimeUnit value={hours} label="Hours" />
          <TimeUnit value={minutes} label="Mins" />
          <TimeUnit value={seconds} label="Secs" />
        </div>
      </CardContent>
    </Card>
  );
}
