'use client';

import { createContext, useContext, ReactNode } from 'react';
import type { UserRole } from '@/lib/types';

const UserContext = createContext<UserRole | null>(null);

export function UserProvider({ children, user }: { children: ReactNode, user: UserRole | null }) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
