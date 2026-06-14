"use client";

import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  ShieldCheck, 
  LayoutGrid, 
  AlertCircle,
  BarChart2,
  Lock,
  Search,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

export default function AdminDashboard() {
  const pendingSellers = [
    { name: 'Elite Electronics Co.', city: 'Berlin', date: '2h ago' },
    { name: 'Nordic Home Decor', city: 'Oslo', date: '5h ago' },
  ];

  const recentFlags = [
    { type: 'Product', id: '#P-902', reason: 'Copyright Claim', status: 'Pending' },
    { type: 'User', id: '#U-112', reason: 'Fraudulent Activity', status: 'Investigating' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-5xl font-headline font-bold tracking-tighter">Global <span className="text-primary">Nexus</span></h1>
            <p className="text-muted-foreground text-lg">NexCart Administrative Control & Oversight.</p>
          </div>
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
            <div className="relative w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search platform logs..." className="pl-12 bg-transparent border-none rounded-xl" />
            </div>
            <Button size="icon" variant="ghost" className="rounded-xl"><ShieldCheck className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { label: 'Total Ecosystem Users', value: '1.2M', icon: Users, color: 'text-blue-400' },
            { label: 'Platform Revenue (YTD)', value: '$124.5M', icon: BarChart2, color: 'text-primary' },
            { label: 'Active Sellers', value: '8,402', icon: LayoutGrid, color: 'text-accent' }
          ].map((stat, i) => (
            <Card key={i} className="glass-card border-none rounded-[2.5rem] p-4">
              <CardContent className="flex items-center gap-6 py-6">
                <div className={`p-5 bg-white/5 rounded-3xl ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-4xl font-headline font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Seller Approvals */}
          <Card className="glass-card border-none rounded-[3rem]">
            <CardHeader className="p-10 pb-6 flex flex-row items-center justify-between">
              <CardTitle className="text-2xl font-headline font-bold">Seller Onboarding</CardTitle>
              <Badge className="bg-primary/20 text-primary border-none">Pending Approvals</Badge>
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-6">
              {pendingSellers.map((seller, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-white/5 border border-white/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center font-bold text-white text-xl">
                      {seller.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{seller.name}</h4>
                      <p className="text-xs text-muted-foreground">{seller.city} • Applied {seller.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" className="rounded-xl text-emerald-400 hover:bg-emerald-400/10"><CheckCircle2 className="w-6 h-6" /></Button>
                    <Button size="icon" variant="ghost" className="rounded-xl text-destructive hover:bg-destructive/10"><XCircle className="w-6 h-6" /></Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full font-bold text-primary uppercase tracking-widest text-xs h-12">View Queue</Button>
            </CardContent>
          </Card>

          {/* Security Monitoring */}
          <Card className="glass-card border-none rounded-[3rem]">
            <CardHeader className="p-10 pb-6 flex flex-row items-center justify-between">
              <CardTitle className="text-2xl font-headline font-bold">Security Oversight</CardTitle>
              <AlertCircle className="w-6 h-6 text-amber-400" />
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-6">
              {recentFlags.map((flag, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-destructive/5 border border-destructive/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{flag.type} {flag.id}</h4>
                      <p className="text-xs text-destructive font-medium uppercase tracking-wider">{flag.reason}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-destructive/30 text-destructive">{flag.status}</Badge>
                </div>
              ))}
              <Button className="w-full h-14 rounded-2xl bg-secondary/50 font-bold hover:bg-secondary">Enter Secure Command Center</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
