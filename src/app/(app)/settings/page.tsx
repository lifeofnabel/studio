import { NotificationSettings } from '@/components/settings/notification-settings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function SettingsPage() {
  return (
    <div className="flex h-full min-h-screen flex-col bg-muted/40">
      <header className="flex h-16 items-center border-b bg-background px-6">
        <h1 className="text-xl font-semibold">Settings</h1>
      </header>
      <main className="flex-1 p-4 md:p-8">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize the look and feel of the chat.</CardDescription>
            </CardHeader>
            <CardContent>
              {/* Theme selection can be implemented here */}
              <p className="text-sm text-muted-foreground">Chat theme selection coming soon.</p>
            </CardContent>
          </Card>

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
