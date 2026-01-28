import { NotificationSettings } from '@/components/settings/notification-settings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { type UserRole } from '@/lib/types';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { ThemeSwitcher } from '@/components/settings/theme-switcher';

export default function SettingsPage({ searchParams }: { searchParams: { user: UserRole }}) {
  const user = searchParams.user;
  return (
    <div className="flex h-full min-h-screen flex-col bg-muted/40">
      <header className="flex h-16 items-center border-b bg-background px-6 gap-4">
        <Link href={`/dashboard?user=${user}`}>
            <Button variant="outline" size="icon" className="h-8 w-8">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <h1 className="text-xl font-semibold flex-1">Settings</h1>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-6">
          <ThemeSwitcher />

          <NotificationSettings />

          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
              <CardDescription>Manage your account settings.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">Account management options coming soon.</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
