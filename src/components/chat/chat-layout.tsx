'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { type Message, type User } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, CheckCheck, Send } from 'lucide-react';
import { format, isToday, isYesterday } from 'date-fns';

interface ChatLayoutProps {
  currentUser: User;
  otherUser: User;
  messages: Message[];
}

function formatTimestamp(timestamp: string) {
  const date = new Date(timestamp);
  if (isToday(date)) {
    return format(date, 'p');
  }
  if (isYesterday(date)) {
    return `Yesterday ${format(date, 'p')}`;
  }
  return format(date, 'MMM d, yyyy');
}

export function ChatLayout({ currentUser, otherUser, messages }: ChatLayoutProps) {
  const [currentMessages, setCurrentMessages] = useState(messages);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;
    const newMessage: Message = {
      id: String(currentMessages.length + 1),
      text: inputValue,
      senderId: currentUser.id,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };
    setCurrentMessages([...currentMessages, newMessage]);
    setInputValue('');
  };

  return (
    <div className="grid h-full min-h-[calc(100vh-4rem)] grid-cols-[300px_1fr]">
      {/* Contact List */}
      <div className="border-r bg-muted/40">
        <Card className="h-full rounded-none border-0 border-r">
          <CardHeader className="p-4">
            <Input placeholder="Search chats..." />
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-8rem)]">
              <div
                className="flex cursor-pointer items-center gap-3 p-4 bg-primary/10 border-l-4 border-primary"
              >
                <Avatar>
                  <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                  <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <p className="font-semibold truncate">{otherUser.name}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    {messages[messages.length-1]?.text}
                  </p>
                </div>
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Message View */}
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        <header className="flex items-center gap-4 border-b p-4">
           <Avatar>
              <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
              <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{otherUser.name}</p>
              <p className="text-sm text-muted-foreground">Online</p>
            </div>
        </header>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {currentMessages.map((msg) => {
              const isCurrentUser = msg.senderId === currentUser.id;
              const statusIcon =
                msg.status === 'read' ? (
                  <CheckCheck className="text-blue-500" />
                ) : msg.status === 'delivered' ? (
                  <CheckCheck />
                ) : (
                  <Check />
                );

              return (
                <div
                  key={msg.id}
                  className={cn('flex items-end gap-2', {
                    'justify-end': isCurrentUser,
                  })}
                >
                  {!isCurrentUser && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={otherUser.avatarUrl} alt={otherUser.name} />
                       <AvatarFallback>{otherUser.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      'max-w-xs rounded-lg p-3 lg:max-w-md',
                      isCurrentUser
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted'
                    )}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <div className={cn("flex items-center gap-1 mt-1", isCurrentUser ? 'justify-end' : 'justify-start')}>
                      <span className={cn("text-xs", isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground")}>
                        {formatTimestamp(msg.timestamp)}
                      </span>
                      {isCurrentUser && statusIcon}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>

        <footer className="border-t p-4">
          <div className="relative">
            <Input
              placeholder="Type a message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="pr-12"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
              onClick={handleSendMessage}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </footer>
      </div>
    </div>
  );
}
