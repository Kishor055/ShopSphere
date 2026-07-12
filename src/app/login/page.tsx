
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Chrome, Mail, Phone, Loader2, ArrowRight } from 'lucide-react';
import Header from '@/components/layout/header';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { auth } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({ title: "Welcome Back", description: "Successfully logged in to ShopSphere." });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Login Failed", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    if (!auth) return;
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast({ title: "Google Login Successful", description: "Connected with ShopSphere." });
      router.push('/dashboard');
    } catch (error: any) {
      toast({ variant: "destructive", title: "Google Login Failed", description: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 flex items-center justify-center py-20">
        <Card className="w-full max-w-md bg-card/50 backdrop-blur-xl border-primary/10 shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardHeader className="space-y-2 text-center pt-10">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-white font-headline font-bold text-3xl mx-auto mb-4 shadow-xl shadow-primary/20">S</div>
            <CardTitle className="text-3xl font-headline font-bold">Sign In to <span className="text-primary">ShopSphere</span></CardTitle>
            <p className="text-muted-foreground text-sm">Enter your credentials to access your global account</p>
          </CardHeader>
          <CardContent className="space-y-6 px-8">
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-12 rounded-xl gap-2 hover:bg-primary/5 hover:border-primary/50" onClick={handleGoogleLogin} disabled={loading}>
                <Chrome className="w-4 h-4 text-primary" /> Google
              </Button>
              <Button variant="outline" className="h-12 rounded-xl gap-2 hover:bg-accent/5 hover:border-accent/50" disabled={loading}>
                <Phone className="w-4 h-4 text-accent" /> Phone
              </Button>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border" /></div>
              <div className="relative flex justify-center text-[10px] uppercase font-bold tracking-widest"><span className="bg-card px-3 text-muted-foreground">Or with Email</span></div>
            </div>

            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Work Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@company.com" 
                  className="rounded-xl h-12 bg-secondary/30" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <Button variant="link" className="px-0 h-auto text-xs font-bold text-primary" asChild>
                    <Link href="/forgot-password">Forgot password?</Link>
                  </Button>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  className="rounded-xl h-12 bg-secondary/30" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <Button className="w-full h-12 rounded-xl text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 group" type="submit" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>Sign In <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" /></>}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="pb-10 pt-2 flex flex-col space-y-4">
            <p className="text-sm text-muted-foreground text-center">
              New to ShopSphere?{" "}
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
