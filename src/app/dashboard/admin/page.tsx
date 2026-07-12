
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
  XCircle,
  TrendingUp,
  Activity,
  Globe
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const { user, loading } = useUser();
  const router = useRouter();

  // Role-Based Authorization
  useEffect(() => {
    if (!loading && (!user || (user as any).role !== 'admin')) {
      // For the demo, we allow access, but in production this would redirect
      // router.push('/');
    }
  }, [user, loading, router]);

  const pendingSellers = [
    { name: 'Elite Electronics Co.', city: 'Berlin', date: '2h ago' },
    { name: 'Nordic Home Decor', city: 'Oslo', date: '5h ago' },
    { name: 'Tokyo Tech Hub', city: 'Tokyo', date: '1d ago' },
  ];

  const recentFlags = [
    { type: 'Product', id: '#P-902', reason: 'Copyright Claim', status: 'Pending' },
    { type: 'User', id: '#U-112', reason: 'Fraudulent Activity', status: 'Investigating' },
  ];

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-primary text-white border-none font-bold uppercase tracking-widest text-[10px] px-3">Master Console</Badge>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> Global Nodes Active
              </div>
            </div>
            <h1 className="text-5xl font-headline font-bold tracking-tighter">ShopSphere <span className="text-primary">Nexus</span></h1>
            <p className="text-muted-foreground text-lg">Platform-wide administrative control & ecosystem oversight.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border shadow-sm">
            <div className="relative w-72">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search platform logs..." className="pl-12 bg-gray-50 border-none rounded-xl h-12" />
            </div>
            <Button size="icon" variant="ghost" className="rounded-xl h-12 w-12"><Globe className="w-5 h-5 text-gray-400" /></Button>
            <Button size="icon" variant="ghost" className="rounded-xl h-12 w-12"><ShieldCheck className="w-5 h-5 text-emerald-500" /></Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { label: 'Total Ecosystem Users', value: '1.2M', icon: Users, color: 'text-blue-500', trend: '+12%' },
            { label: 'Platform Revenue (YTD)', value: '$124.5M', icon: BarChart2, color: 'text-primary', trend: '+18%' },
            { label: 'Active Sellers', value: '8,402', icon: LayoutGrid, color: 'text-accent', trend: '+5%' }
          ].map((stat, i) => (
            <Card key={i} className="border-none rounded-[2.5rem] shadow-xl shadow-blue-500/5 bg-white p-4">
              <CardContent className="flex items-center gap-6 py-6">
                <div className={`p-5 bg-gray-50 rounded-3xl ${stat.color}`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</p>
                    <Badge variant="outline" className="text-[9px] border-emerald-500/20 text-emerald-600 font-bold">{stat.trend}</Badge>
                  </div>
                  <p className="text-4xl font-headline font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Seller Approvals */}
          <Card className="border-none rounded-[3rem] shadow-2xl bg-white overflow-hidden">
            <CardHeader className="p-10 pb-6 flex flex-row items-center justify-between bg-gray-50/50 border-b">
              <div>
                <CardTitle className="text-2xl font-headline font-bold">Seller Onboarding</CardTitle>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mt-1">Pending verification queue</p>
              </div>
              <Badge className="bg-primary/10 text-primary border-none font-bold">3 Actions Required</Badge>
            </CardHeader>
            <CardContent className="p-10 space-y-6">
              {pendingSellers.map((seller, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-gray-50 border border-gray-100 group hover:border-primary/30 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center font-bold text-white text-xl">
                      {seller.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{seller.name}</h4>
                      <p className="text-xs text-muted-foreground font-medium">{seller.city} • Applied {seller.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="ghost" className="rounded-xl text-emerald-500 hover:bg-emerald-50"><CheckCircle2 className="w-6 h-6" /></Button>
                    <Button size="icon" variant="ghost" className="rounded-xl text-destructive hover:bg-destructive/5"><XCircle className="w-6 h-6" /></Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full font-bold text-primary uppercase tracking-widest text-xs h-12">Expand Full Queue</Button>
            </CardContent>
          </Card>

          {/* Security Monitoring */}
          <Card className="border-none rounded-[3rem] shadow-2xl bg-white overflow-hidden">
            <CardHeader className="p-10 pb-6 flex flex-row items-center justify-between bg-destructive/5 border-b border-destructive/10">
              <div>
                <CardTitle className="text-2xl font-headline font-bold">Security Oversight</CardTitle>
                <p className="text-xs text-destructive font-bold uppercase tracking-widest mt-1">Real-time threat detection</p>
              </div>
              <AlertCircle className="w-6 h-6 text-amber-500 animate-pulse" />
            </CardHeader>
            <CardContent className="p-10 space-y-6">
              {recentFlags.map((flag, i) => (
                <div key={i} className="flex items-center justify-between p-6 rounded-[2rem] bg-destructive/5 border border-destructive/10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-destructive" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{flag.type} {flag.id}</h4>
                      <p className="text-xs text-destructive font-bold uppercase tracking-wider">{flag.reason}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-destructive/30 text-destructive font-bold">{flag.status}</Badge>
                </div>
              ))}
              <Button className="w-full h-14 rounded-2xl bg-gray-900 text-white font-bold hover:bg-black transition-all">Enter Secure Command Center</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
