'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import React, { useEffect } from 'react';
import Link from 'next/link';
import { UserProvider, useUser } from '@/contexts/user-context';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarFooter
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { CalendarDays, LogOut, MessageSquare, Settings } from 'lucide-react';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { type UserRole } from '@/lib/types';

function AppContent({ children }: { children: React.ReactNode }) {
  const user = useUser();
  const pathname = usePathname();
  const router = useRouter();

  if (!user) {
    // This can happen briefly on client-side navigation.
    // Or if the query param is missing.
    // In a real app, you'd have a more robust auth check.
    useEffect(() => {
      router.push('/');
    }, [router]);
    return <div className="flex h-screen w-screen items-center justify-center">Loading...</div>;
  }
  
  if (pathname.startsWith('/dashboard')) {
    return <>{children}</>;
  }

  const navItems = [
    { href: '/chat', label: 'Chat', icon: MessageSquare },
    { href: '/dashboard', label: 'Dashboard', icon: CalendarDays },
    { href: '/settings', label: 'Settings', icon: Settings },
  ];

  const herAvatar = PlaceHolderImages.find(p => p.id === 'avatar-her');
  const himAvatar = PlaceHolderImages.find(p => p.id === 'avatar-him');
  const avatar = user === 'Her' ? herAvatar : himAvatar;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={`${item.href}?user=${user}`} legacyBehavior passHref>
                  <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)}>
                    <a>
                      <item.icon />
                      <span>{item.label}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src={avatar?.imageUrl} alt={user} data-ai-hint={avatar?.imageHint}/>
              <AvatarFallback>{user.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Welcome back</span>
              <span className="text-muted-foreground text-sm">{user}</span>
            </div>
          </div>
          <Link href="/" legacyBehavior passHref>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LogOut />
              <span>Log out</span>
            </Button>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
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
