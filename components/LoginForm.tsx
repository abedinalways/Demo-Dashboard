
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { ComponentProps, useState } from 'react';
import { useLoginMutation } from '@/rtk/features/all-apis/auth/authApi';

import { setCookie } from 'nookies';
import { useRouter } from 'next/navigation';

export function LoginForm({ className, ...props }: ComponentProps<'div'>) {
  const [login, { isLoading, error, data }] = useLoginMutation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(email, password);
    try {
      const response = await login({ email, password }).unwrap();
      console.log('✅ Login successful:', response);

      const token = response.authorization?.token;
      const type = response.authorization?.type || 'Bearer';

      if (token) {
        setCookie(null, 'token', `${type} ${token}`, {
          maxAge: 7 * 24 * 60 * 60, // 7 days
          path: '/',
          sameSite: 'lax',
        });
        router.push('/dashboard');
      }
    } catch (err) {
      console.error('❌ Login failed:', err);
    }
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>Login with your Email & Password</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="m@example.com"
                  required
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </Field>
              <Field>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Logging in...' : 'Login'}
                </Button>
                {error && (
                  <p className="mt-2 text-sm text-red-500">
                    Login failed. Please check your credentials.
                  </p>
                )}
                {data && (
                  <p className="mt-2 text-sm text-green-600">
                    Login successful!
                  </p>
                )}
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="#">Sign up</a>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our{' '}
        <a href="#" className="underline">
          Terms of Service
        </a>{' '}
        and{' '}
        <a href="#" className="underline">
          Privacy Policy
        </a>
        .
      </FieldDescription>
    </div>
  );
}
