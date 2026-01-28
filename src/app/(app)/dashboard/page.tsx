import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { type UserRole } from '@/lib/types';
import { CountdownCard } from '@/components/dashboard/countdown-card';
import { mockEvents } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Settings, LogOut, Calendar, MessageSquare } from 'lucide-react';

export default function DashboardPage({
  searchParams,
}: {
  searchParams: { user: UserRole };
}) {
  const user = searchParams.user;
  const events = mockEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const herAvatar = PlaceHolderImages.find(p => p.id === 'avatar-her');
  const himAvatar = PlaceHolderImages.find(p => p.id === 'avatar-him');
  const avatar = user === 'Her' ? herAvatar : himAvatar;

  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background font-body">
      <main className="flex flex-1 flex-col items-center justify-between w-full max-w-4xl p-4 sm:p-8">
        {/* Top section */}
        <div className="w-full text-center">
            <Avatar className="h-20 w-20 mx-auto mb-4 border-2 border-primary">
                <AvatarImage src={avatar?.imageUrl} alt={user} data-ai-hint={avatar?.imageHint} />
                <AvatarFallback>{user.charAt(0)}</AvatarFallback>
            </Avatar>
            <h2 className="text-2xl font-semibold mb-2">Welcome back, {user}</h2>
            <p className="text-muted-foreground mb-6">Ready to connect? Jump back into your conversation.</p>
            <Link href={`/chat?user=${user}`}>
                <Button size="lg" className="gap-2">
                    <MessageSquare />
                    Jump to Chat
                </Button>
            </Link>
        </div>

        {/* Middle section (countdowns) */}
        <div className="w-full my-12">
            <h3 className="text-xl font-semibold mb-4 text-center">Upcoming Deadlines</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {events.map((event) => (
                    <CountdownCard key={event.id} event={event} />
                ))}
            </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href={`/events?user=${user}`}>
              <Button variant="outline" className="gap-2">
                  <Calendar />
                  Manage Events
              </Button>
          </Link>
          <Link href={`/settings?user=${user}`}>
              <Button variant="outline" className="gap-2">
                  <Settings />
                  Settings
              </Button>
          </Link>
          <Link href="/">
              <Button variant="ghost" className="gap-2 text-muted-foreground">
                  <LogOut />
                  Log out
              </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
