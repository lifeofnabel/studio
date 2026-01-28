export type UserRole = 'Her' | 'Him';

export interface User {
  id: string;
  name: UserRole;
  email: string;
  avatarUrl: string;
}

export interface Event {
  id: string;
  title: string;
  date: string; // ISO string
  owner: UserRole | 'Shared';
}

export interface Message {
  id: string;
  text: string;
  timestamp: string; // ISO string
  senderId: string;
  status: 'sent' | 'delivered' | 'read';
}
