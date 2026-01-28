'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { type UserRole } from '@/lib/types';
import { cn } from '@/lib/utils';

interface LoginFormProps {
  role: UserRole;
}

export function LoginForm({ role }: LoginFormProps) {
  const router = useRouter();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push(`/dashboard?user=${role}`);
  };

  return (
    <Card className="w-full border-none bg-transparent shadow-none">
      <CardHeader className="text-center">
        <CardTitle
          className={cn(
            'text-4xl font-bold tracking-tight',
            role === 'Her' ? 'text-her-secondary' : 'text-him-secondary'
          )}
        >
          {role}
        </CardTitle>
        <CardDescription>Welcome back. Please sign in.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`${role}-email`}>Email</Label>
            <Input id={`${role}-email`} type="email" placeholder="you@example.com" defaultValue={`${role.toLowerCase()}@dualis.app`} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`${role}-password`}>Password</Label>
            <Input id={`${role}-password`} type="password" required defaultValue="password" />
          </div>
          <Button 
            type="submit" 
            className={cn(
              'w-full',
              role === 'Her' ? 'bg-her-primary hover:bg-her-secondary' : 'bg-him-primary hover:bg-him-secondary',
              'text-primary-foreground'
            )}
          >
            Sign In as {role}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
