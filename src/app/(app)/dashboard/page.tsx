import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { type UserRole } from '@/lib/types';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { SmartFilterSuggestions } from '@/components/dashboard/smart-filter-suggestions';

export default function DashboardPage({
  searchParams,
}: {
  searchParams: { user: UserRole };
}) {
  const user = searchParams.user;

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
      <main className="flex flex-1 items-center justify-center p-4 md:p-8">
        <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Welcome, {user}</h2>
            <p className="text-muted-foreground mb-8">
                Ready to connect? Jump back into your conversation.
            </p>
            <Link href={`/chat?user=${user}`}>
                <Button size="lg" className="gap-2">
                    <MessageSquare />
                    Go to Chat
                    <ArrowRight />
                </Button>
            </Link>
        </div>
      </main>
    </div>
  );
}
