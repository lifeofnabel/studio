'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import { UserProvider, useUser } from '@/contexts/user-context';
import { type UserRole } from '@/lib/types';

function AppContent({ children }: { children: React.ReactNode }) {
  const user = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      // In a real app, you'd have a more robust auth check.
      router.push('/');
    }
  }, [user, router]);
  
  if (!user) {
    return <div className="flex h-screen w-screen items-center justify-center">Loading...</div>;
  }

  return <>{children}</>;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams();
  const user = searchParams.get('user') as UserRole | null;

  useEffect(() => {
    document.body.classList.remove('theme-her', 'theme-him');
    if (user === 'Her') {
      document.body.classList.add('theme-her');
    } else if (user === 'Him') {
      document.body.classList.add('theme-him');
    }
  }, [user]);

  return (
    <UserProvider user={user}>
      <AppContent>{children}</AppContent>
    </UserProvider>
  );
}
