import { ChatLayout } from '@/components/chat/chat-layout';
import { mockMessages, mockUsers } from '@/lib/data';
import { type UserRole } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ChatPage({
  searchParams,
}: {
  searchParams: { user: UserRole };
}) {
  const currentUser = mockUsers.find(u => u.name === searchParams.user);
  const otherUser = mockUsers.find(u => u.name !== searchParams.user);

  if (!currentUser || !otherUser) {
    return <div>Error: User not found.</div>;
  }

  return (
    <div className="flex flex-col h-screen bg-background">
       <header className="flex h-16 items-center border-b bg-background px-6 gap-4 shrink-0">
          <Link href={`/dashboard?user=${searchParams.user}`}>
              <Button variant="outline" size="icon" className="h-8 w-8">
                  <ArrowLeft className="h-4 w-4" />
              </Button>
          </Link>
          <h1 className="text-xl font-semibold flex-1">Chat</h1>
      </header>
      <main className="flex-1 overflow-hidden">
        <ChatLayout
          currentUser={currentUser}
          otherUser={otherUser}
          messages={mockMessages}
        />
      </main>
    </div>
  );
}
