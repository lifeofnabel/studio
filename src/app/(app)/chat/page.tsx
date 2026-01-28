import { ChatLayout } from '@/components/chat/chat-layout';
import { mockMessages, mockUsers } from '@/lib/data';
import { type UserRole } from '@/lib/types';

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
    <div className="h-full">
      <ChatLayout
        currentUser={currentUser}
        otherUser={otherUser}
        messages={mockMessages}
      />
    </div>
  );
}
