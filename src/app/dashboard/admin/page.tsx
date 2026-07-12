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
  Globe,
  Database,
  Download,
  FileCode,
  Package,
  Zap,
  Award,
  ArrowUpRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as ChartTooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';

const SALES_DATA = [
  { day: 'Mon', sales: 4000, revenue: 12400 },
  { day: 'Tue', sales: 3000, revenue: 9800 },
  { day: 'Wed', sales: 5000, revenue: 15600 },
  { day: 'Thu', sales: 2780, revenue: 11000 },
  { day: 'Fri', sales: 1890, revenue: 19800 },
  { day: 'Sat', sales: 8390, revenue: 25000 },
  { day: 'Sun', sales: 9490, revenue: 31000 },
];

export default function AdminDashboard() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || (user as any).role !== 'admin')) {
      // production: router.push('/');
    }
  }, [user, loading, router]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-32">
      <Header />
      <main className="container mx-auto px-6 py-12 max-w-[1600px]">
        {/* Enterprise Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge className="bg-primary text-white border-none font-black uppercase tracking-[0.3em] text-[10px] px-4 py-1 rounded-full shadow-lg shadow-primary/20">Master Nexus Control</Badge>
              <div className="flex items-center gap-2 text-xs text-emerald-600 font-black uppercase tracking-widest">
                <Activity className="w-4 h-4 animate-pulse" /> Platform Sync: Live
              </div>
            </div>
            <h1 className="text-6xl font-headline font-black tracking-tighter text-gray-900 leading-none">ShopSphere <span className="text-primary">Intelligence</span></h1>
            <p className="text-gray-500 text-xl font-medium max-w-2xl">Global administrative oversight, real-time analytics, and enterprise catalog orchestration.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-3xl border shadow-2xl shadow-black/5">
            <div className="flex flex-col items-end px-4 border-r">
               <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total Valuation</span>
               <span className="text-2xl font-black text-gray-900">$124.8M</span>
            </div>
            <Button size="icon" variant="ghost" className="rounded-2xl h-14 w-14 bg-primary/5 hover:bg-primary transition-all group">
               <Globe className="w-6 h-6 text-primary group-hover:text-white" />
            </Button>
            <Button size="icon" variant="ghost" className="rounded-2xl h-14 w-14 bg-accent/5 hover:bg-accent transition-all group">
               <Database className="w-6 h-6 text-accent group-hover:text-white" />
            </Button>
          </div>
        </div>

        {/* Executive Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            { label: 'Platform Revenue', value: '$1.24M', icon: BarChart2, color: 'text-primary', trend: '+18%', up: true, bg: 'bg-blue-50' },
            { label: 'Global Userbase', value: '84,201', icon: Users, color: 'text-blue-500', trend: '+12%', up: true, bg: 'bg-indigo-50' },
            { label: 'Market Sellers', value: '4,102', icon: Award, color: 'text-accent', trend: '+5%', up: true, bg: 'bg-purple-50' },
            { label: 'Security Score', value: '99.9%', icon: ShieldCheck, color: 'text-emerald-500', trend: 'OPTIMAL', up: true, bg: 'bg-emerald-50' }
          ].map((stat, i) => (
            <Card key={i} className="border-none rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.04)] bg-white p-4 hover:scale-[1.02] transition-all cursor-pointer group">
              <CardContent className="flex items-center gap-6 py-8">
                <div className={`p-5 rounded-[2rem] ${stat.bg} ${stat.color} group-hover:bg-primary group-hover:text-white transition-colors`}>
                  <stat.icon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-3xl font-black tracking-tighter text-gray-900">{stat.value}</p>
                  <div className={`flex items-center gap-1 text-[11px] font-black mt-1 ${stat.up ? 'text-emerald-600' : 'text-primary'}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />} {stat.trend} week-over-week
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
          {/* Growth Intelligence Area Chart */}
          <Card className="lg:col-span-8 border-none rounded-[4rem] shadow-2xl bg-white overflow-hidden p-4">
            <CardHeader className="p-10 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black tracking-tight flex items-center gap-3">
                   <TrendingUp className="w-6 h-6 text-primary" /> Ecosystem Growth Index
                </CardTitle>
                <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-2">Real-time revenue stream vs acquisition</p>
              </div>
              <div className="flex bg-gray-50 p-2 rounded-2xl gap-2">
                <Button variant="ghost" size="sm" className="text-[10px] font-black rounded-xl px-6 h-10 bg-white shadow-sm">7 DAYS</Button>
                <Button variant="ghost" size="sm" className="text-[10px] font-black rounded-xl px-6 h-10 text-gray-400">30 DAYS</Button>
              </div>
            </CardHeader>
            <CardContent className="p-10 pt-0 h-[450px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={SALES_DATA}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 'bold'}} dy={15} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 'bold'}} />
                  <ChartTooltip 
                    contentStyle={{borderRadius: '1.5rem', border: 'none', boxShadow: '0 20px 40px rgba(0,0,0,0.1)', padding: '16px'}}
                    itemStyle={{fontWeight: '900', fontSize: '12px', textTransform: 'uppercase'}}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
                  <Area type="monotone" dataKey="sales" stroke="hsl(var(--accent))" strokeWidth={3} strokeDasharray="10 10" fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Core System Controls */}
          <div className="lg:col-span-4 space-y-8">
            <Card className="border-none rounded-[3rem] shadow-2xl bg-gray-900 text-white p-10 overflow-hidden relative group">
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
                      <Zap className="w-6 h-6 text-white fill-current" />
                   </div>
                   <h3 className="text-2xl font-black tracking-tight">Node Health</h3>
                </div>
                <p className="text-gray-400 text-lg font-medium">All 14 global server nodes are operational. Latency currently averaging <span className="text-emerald-400 font-bold">14ms</span>.</p>
                <Button className="w-full bg-white text-gray-900 hover:bg-primary hover:text-white transition-all font-black rounded-2xl h-14 text-lg">Diagnostics Panel</Button>
              </div>
              <Activity className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 group-hover:rotate-12 transition-transform duration-1000" />
            </Card>

            <Card className="border-none rounded-[3rem] shadow-2xl bg-white p-8 space-y-8">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 border-b border-gray-50 pb-6 flex items-center justify-between">
                 Nexus Core Orchestration <Settings className="w-4 h-4" />
              </h4>
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start h-14 rounded-2xl gap-4 font-black border-gray-50 hover:bg-primary/5 hover:border-primary/20 transition-all px-6">
                  <Database className="w-5 h-5 text-blue-500" /> Catalog Indexing Engine
                </Button>
                <Button variant="outline" className="w-full justify-start h-14 rounded-2xl gap-4 font-black border-gray-50 hover:bg-primary/5 hover:border-primary/20 transition-all px-6">
                  <Users className="w-5 h-5 text-accent" /> Role-Based Access Audit
                </Button>
                <Button variant="outline" className="w-full justify-start h-14 rounded-2xl gap-4 font-black border-gray-50 hover:bg-primary/5 hover:border-primary/20 transition-all px-6">
                  <FileCode className="w-5 h-5 text-emerald-500" /> Security Rules Deployment
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Moderation Stream */}
          <Card className="border-none rounded-[4rem] shadow-2xl bg-white overflow-hidden">
             <CardHeader className="p-10 flex flex-row items-center justify-between bg-gray-50/50 border-b border-gray-100">
               <div className="space-y-1">
                 <CardTitle className="text-xl font-black tracking-tight">Merchant Catalog Streams</CardTitle>
                 <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Awaiting enterprise verification</p>
               </div>
               <Badge className="bg-primary text-white border-none font-black px-4 py-2 rounded-xl">12 IN QUEUE</Badge>
             </CardHeader>
             <CardContent className="p-0">
               <div className="divide-y divide-gray-50">
                 {[
                   { name: 'Ultra-Wide Sphereo 15', seller: 'VisionTech Corp', price: '$899', date: '2h ago', risk: 'Low' },
                   { name: 'Heritage Collection Jacket', seller: 'Moda Global', price: '$245', date: '5h ago', risk: 'Low' }
                 ].map((p, i) => (
                   <div key={i} className="flex items-center justify-between p-8 hover:bg-gray-50/50 transition-colors cursor-pointer group">
                     <div className="flex items-center gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center font-black text-gray-300 group-hover:bg-primary/10 group-hover:text-primary transition-all">#</div>
                       <div>
                         <p className="text-lg font-black text-gray-900 leading-none mb-1">{p.name}</p>
                         <div className="flex items-center gap-3">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{p.seller}</span>
                            <span className="text-[10px] text-primary font-black uppercase">{p.price}</span>
                            <Badge variant="outline" className="text-[8px] border-emerald-100 text-emerald-600 bg-emerald-50/50 rounded-lg">{p.risk} Risk</Badge>
                         </div>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <Button size="icon" variant="ghost" className="text-emerald-500 h-11 w-11 rounded-xl bg-emerald-50 hover:bg-emerald-500 hover:text-white"><CheckCircle2 className="w-6 h-6" /></Button>
                       <Button size="icon" variant="ghost" className="text-destructive h-11 w-11 rounded-xl bg-destructive/5 hover:bg-destructive hover:text-white"><XCircle className="w-6 h-6" /></Button>
                     </div>
                   </div>
                 ))}
               </div>
               <div className="p-6 bg-gray-50/30 text-center">
                 <Button variant="link" className="text-xs font-black uppercase tracking-[0.3em] text-primary">Access Full Governance Table</Button>
               </div>
             </CardContent>
          </Card>

          {/* Real-time Event Journal */}
          <Card className="border-none rounded-[4rem] shadow-2xl bg-white overflow-hidden">
             <CardHeader className="p-10 flex flex-row items-center justify-between bg-gray-50/50 border-b border-gray-100">
               <div className="space-y-1">
                 <CardTitle className="text-xl font-black tracking-tight">Marketplace Event Log</CardTitle>
                 <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Global transaction signals</p>
               </div>
               <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl uppercase tracking-widest">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> LIVE STREAM
               </div>
             </CardHeader>
             <CardContent className="p-10 space-y-8">
                {[
                  { user: 'Sarah J.', action: 'authorized checkout flow', id: 'ORD-921', time: 'Just now', icon: Zap },
                  { user: 'Security Bot-01', action: 'audited storage rules', id: 'SR-AUTH', time: '4m ago', icon: ShieldCheck },
                  { user: 'Liam W.', action: 'initiated seller onboarding', id: 'SEL-REQ', time: '12m ago', icon: Globe }
                ].map((log, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-1 h-auto bg-gray-100 rounded-full group-hover:bg-primary transition-all shrink-0" />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                         <log.icon className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary transition-colors" />
                         <p className="text-sm font-medium text-gray-700">
                           <span className="font-black text-gray-900">{log.user}</span> {log.action} <span className="font-mono text-[11px] bg-gray-100 px-2 py-0.5 rounded-lg text-primary font-bold">{log.id}</span>
                         </p>
                      </div>
                      <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{log.time}</p>
                    </div>
                  </div>
                ))}
                <Button className="w-full h-14 bg-gray-50 text-gray-900 border border-gray-100 font-black rounded-2xl text-xs uppercase tracking-[0.3em] hover:bg-primary hover:text-white transition-all mt-6 shadow-sm">Explore Event Audit Trail</Button>
             </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}