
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
  Package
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
  Line
} from 'recharts';

const SALES_DATA = [
  { day: 'Mon', sales: 4000, revenue: 12400 },
  { day: 'Tue', sales: 3000, revenue: 9800 },
  { day: 'Wed', sales: 2000, revenue: 15600 },
  { day: 'Thu', sales: 2780, revenue: 11000 },
  { day: 'Fri', sales: 1890, revenue: 19800 },
  { day: 'Sat', sales: 2390, revenue: 25000 },
  { day: 'Sun', sales: 3490, revenue: 21000 },
];

export default function AdminDashboard() {
  const { user, loading } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('analytics');

  useEffect(() => {
    if (!loading && (!user || (user as any).role !== 'admin')) {
      // In production, enforce redirect
      // router.push('/');
    }
  }, [user, loading, router]);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge className="bg-primary text-white border-none font-bold uppercase tracking-widest text-[10px] px-3">Master Console</Badge>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> Platform Sync: Live
              </div>
            </div>
            <h1 className="text-5xl font-headline font-bold tracking-tighter">ShopSphere <span className="text-primary">Nexus</span></h1>
            <p className="text-muted-foreground text-lg">System-wide administrative oversight and enterprise intelligence.</p>
          </div>
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl border shadow-sm">
            <Button variant="ghost" size="sm" className="font-bold text-xs gap-2"><Download className="w-4 h-4" /> Export Logs</Button>
            <Button size="icon" variant="ghost" className="rounded-xl h-12 w-12"><Globe className="w-5 h-5 text-gray-400" /></Button>
            <Button size="icon" variant="ghost" className="rounded-xl h-12 w-12"><Database className="w-5 h-5 text-primary" /></Button>
          </div>
        </div>

        {/* Global Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Platform Revenue', value: '$1.24M', icon: BarChart2, color: 'text-primary', trend: '+18%', up: true },
            { label: 'Ecosystem Users', value: '84,201', icon: Users, color: 'text-blue-500', trend: '+12%', up: true },
            { label: 'Active Sellers', value: '4,102', icon: LayoutGrid, color: 'text-accent', trend: '+5%', up: true },
            { label: 'Security Flags', value: '02', icon: ShieldCheck, color: 'text-emerald-500', trend: '-80%', up: false }
          ].map((stat, i) => (
            <Card key={i} className="border-none rounded-[2rem] shadow-xl shadow-blue-500/5 bg-white p-2">
              <CardContent className="flex items-center gap-4 py-6">
                <div className={`p-4 bg-gray-50 rounded-2xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{stat.label}</p>
                  <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
                  <span className={`text-[10px] font-bold ${stat.up ? 'text-emerald-600' : 'text-primary'}`}>{stat.trend} this week</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Main Chart */}
          <Card className="lg:col-span-8 border-none rounded-[2.5rem] shadow-xl bg-white overflow-hidden">
            <CardHeader className="p-8 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-headline font-bold">Growth Intelligence</CardTitle>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mt-1">Daily revenue vs Active orders</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="text-[10px] font-bold rounded-lg px-4">7 DAYS</Button>
                <Button variant="ghost" size="sm" className="text-[10px] font-bold rounded-lg px-4">30 DAYS</Button>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-0 h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={SALES_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <ChartTooltip 
                    contentStyle={{borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    itemStyle={{fontWeight: 'bold', textTransform: 'uppercase', fontSize: '10px'}}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={4} dot={{ r: 4, fill: 'hsl(var(--primary))', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="sales" stroke="hsl(var(--accent))" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Quick Controls */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none rounded-[2rem] shadow-xl bg-gray-900 text-white p-8 overflow-hidden relative group">
              <div className="relative z-10 space-y-4">
                <h3 className="text-xl font-bold">System Health</h3>
                <p className="text-gray-400 text-sm">All global nodes are operational. Firestore read/write latency is within optimal range (12ms).</p>
                <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 font-bold rounded-xl h-12">View Node Status</Button>
              </div>
              <Activity className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 group-hover:rotate-12 transition-transform" />
            </Card>

            <Card className="border-none rounded-[2rem] shadow-xl bg-white p-6 space-y-6">
              <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground border-b pb-4">Nexus Core Controls</h4>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start h-12 rounded-xl gap-3 font-bold border-gray-100">
                  <Database className="w-4 h-4 text-blue-500" /> Catalog Indexing
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 rounded-xl gap-3 font-bold border-gray-100">
                  <Users className="w-4 h-4 text-accent" /> Role Permissions
                </Button>
                <Button variant="outline" className="w-full justify-start h-12 rounded-xl gap-3 font-bold border-gray-100">
                  <FileCode className="w-4 h-4 text-emerald-500" /> Security Rule Audit
                </Button>
              </div>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Product Moderation */}
          <Card className="border-none rounded-[2.5rem] shadow-xl bg-white overflow-hidden">
             <CardHeader className="p-8 flex flex-row items-center justify-between bg-gray-50/50">
               <CardTitle className="text-lg font-headline font-bold">Catalog Moderation</CardTitle>
               <Badge className="bg-primary/10 text-primary border-none">12 Pending Approval</Badge>
             </CardHeader>
             <CardContent className="p-0">
               <div className="divide-y divide-gray-50">
                 {[
                   { name: 'Ultra-Wide Curved Display', seller: 'VisionTech', price: '$899', date: '2h ago' },
                   { name: 'Heritage Leather Jacket', seller: 'Mode Global', price: '$245', date: '5h ago' }
                 ].map((p, i) => (
                   <div key={i} className="flex items-center justify-between p-6 hover:bg-gray-50 transition-colors">
                     <div className="flex items-center gap-4">
                       <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-gray-400">#</div>
                       <div>
                         <p className="text-sm font-bold">{p.name}</p>
                         <p className="text-[10px] text-muted-foreground font-medium uppercase">{p.seller} • {p.price}</p>
                       </div>
                     </div>
                     <div className="flex gap-2">
                       <Button size="icon" variant="ghost" className="text-emerald-500 h-9 w-9"><CheckCircle2 className="w-5 h-5" /></Button>
                       <Button size="icon" variant="ghost" className="text-destructive h-9 w-9"><XCircle className="w-5 h-5" /></Button>
                     </div>
                   </div>
                 ))}
               </div>
               <div className="p-4 bg-gray-50/50 text-center">
                 <Button variant="link" className="text-xs font-bold uppercase tracking-widest text-primary">Expand Full Catalog View</Button>
               </div>
             </CardContent>
          </Card>

          {/* User Activity Streams */}
          <Card className="border-none rounded-[2.5rem] shadow-xl bg-white overflow-hidden">
             <CardHeader className="p-8 flex flex-row items-center justify-between bg-gray-50/50">
               <CardTitle className="text-lg font-headline font-bold">Real-Time Event Log</CardTitle>
               <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> LIVE
               </div>
             </CardHeader>
             <CardContent className="p-6 space-y-6">
                {[
                  { user: 'Sarah J.', action: 'placed high-value order', id: '#SPH-921', time: 'Just now' },
                  { user: 'Admin-01', action: 'updated storage security rules', id: '', time: '4m ago' },
                  { user: 'Liam W.', action: 'requested seller verification', id: '#SR-22', time: '12m ago' }
                ].map((log, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-1.5 h-auto bg-gray-100 rounded-full shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-gray-700">
                        <span className="font-bold text-gray-900">{log.user}</span> {log.action} <span className="font-mono text-[10px] bg-gray-100 px-1 rounded">{log.id}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase mt-1">{log.time}</p>
                    </div>
                  </div>
                ))}
                <Button className="w-full h-12 bg-white text-gray-900 border border-gray-100 font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-gray-50 mt-4">System Event Explorer</Button>
             </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
