import { type User, type Event, type Message } from './types';
import { subDays, addDays } from 'date-fns';

export const mockUsers: User[] = [
  {
    id: 'user_her',
    name: 'Her',
    email: 'her@dualis.app',
    avatarUrl: 'https://picsum.photos/seed/103/200/200',
  },
  {
    id: 'user_him',
    name: 'Him',
    email: 'him@dualis.app',
    avatarUrl: 'https://picsum.photos/seed/104/200/200',
  },
];

const now = new Date();

export const mockEvents: Event[] = [
  { id: '1', title: 'Mathematics Exam II', date: addDays(now, 12).toISOString(), owner: 'Him' },
  { id: '2', title: 'Art History Final', date: addDays(now, 25).toISOString(), owner: 'Her' },
  { id: '3', title: 'Project Presentation', date: addDays(now, 48).toISOString(), owner: 'Shared' },
  { id: '4', title: 'Physics Midterm', date: addDays(now, 60).toISOString(), owner: 'Him' },
  { id: '5', title: 'Literature Paper Due', date: addDays(now, 5).toISOString(), owner: 'Her' },
];

export const mockMessages: Message[] = [
  { id: '1', text: 'Hey, how are you studying for the physics exam?', senderId: 'user_her', timestamp: subDays(now, 1).toISOString(), status: 'read' },
  { id: '2', text: "Hey! I'm good, just reviewing my notes. It's pretty tough. You?", senderId: 'user_him', timestamp: subDays(now, 1).toISOString(), status: 'read' },
  { id: '3', text: 'Same here. I think we should study together for the presentation, it is a shared grade after all.', senderId: 'user_her', timestamp: subDays(now, 1).toISOString(), status: 'read' },
  { id: '4', text: 'Absolutely! When are you free?', senderId: 'user_him', timestamp: new Date().toISOString(), status: 'read' },
  { id: '5', text: 'I can do tomorrow afternoon. This is quite dringend, the deadline is approaching!', senderId: 'user_her', timestamp: new Date().toISOString(), status: 'delivered' },
  { id: '6', text: "Perfect, please book a room in the uni library.", senderId: 'user_him', timestamp: new Date().toISOString(), status: 'sent' },
];
