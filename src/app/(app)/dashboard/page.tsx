import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CountdownCard } from '@/components/dashboard/countdown-card';
import { mockEvents } from '@/lib/data';
import { type UserRole } from '@/lib/types';
import { Sparkles } from 'lucide-react';
import { SmartFilterSuggestions } from '@/components/dashboard/smart-filter-suggestions';

export default function DashboardPage({
  searchParams,
}: {
  searchParams: { user: UserRole };
}) {
  const user = searchParams.user;
  const events = mockEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="flex h-full min-h-screen flex-col bg-muted/40">
      <header className="flex h-16 items-center justify-between border-b bg-background px-6">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <SmartFilterSuggestions />
          <Link href={`/events?user=${user}`}>
            <Button>Manage Events</Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {events.map((event) => (
            <CountdownCard key={event.id} event={event} />
          ))}
        </div>
      </main>
    </div>
  );
}
