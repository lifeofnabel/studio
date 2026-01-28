import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EventForm } from '@/components/events/event-form';
import { mockEvents } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ArrowLeft, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { type UserRole } from '@/lib/types';

export default function EventsPage({ searchParams }: { searchParams: { user: UserRole }}) {
  const events = mockEvents.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const user = searchParams.user;

  return (
    <div className="flex h-full min-h-screen flex-col bg-muted/40">
      <header className="flex h-16 items-center border-b bg-background px-6 gap-4">
        <Link href={`/dashboard?user=${user}`}>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-xl font-semibold flex-1">Manage Events</h1>
        <EventForm />
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Event</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={event.id}>
                  <TableCell className="font-medium">{event.title}</TableCell>
                  <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge
                      className={cn({
                        'bg-her-primary/20 text-her-secondary border-her-primary': event.owner === 'Her',
                        'bg-him-primary/20 text-him-secondary border-him-primary': event.owner === 'Him',
                        'bg-shared-primary/20 text-shared-secondary border-shared-primary': event.owner === 'Shared',
                      })}
                      variant="outline"
                    >
                      {event.owner}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>
    </div>
  );
}
