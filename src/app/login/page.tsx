
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Github, Chrome } from 'lucide-react';
import Header from '@/components/layout/header';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 flex items-center justify-center py-20">
        <Card className="w-full max-w-md bg-card/50 backdrop-blur-sm border-border shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-3xl font-headline font-bold">Welcome <span className="text-primary">Back</span></CardTitle>
            <p className="text-muted-foreground text-sm">Enter your credentials to access your account</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="gap-2">
                <Chrome className="w-4 h-4" /> Google
              </Button>
              <Button variant="outline" className="gap-2">
                <Github className="w-4 h-4" /> GitHub
              </Button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">Or continue with</span></div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" className="bg-secondary/30" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Button variant="link" className="px-0 text-xs text-primary" asChild>
                  <Link href="#">Forgot password?</Link>
                </Button>
              </div>
              <Input id="password" type="password" className="bg-secondary/30" />
            </div>
            <Button className="w-full h-12 text-lg bg-primary hover:bg-primary/90" asChild>
              <Link href="/dashboard">Log In</Link>
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              Don't have an account?{" "}
              <Link href="/register" className="text-primary font-bold hover:underline">
                Create Account
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
    </div>
  );
}
