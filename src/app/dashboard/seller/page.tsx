"use client";

import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  Package, 
  Settings, 
  TrendingUp,
  Plus,
  Box,
  Truck,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';

export default function SellerDashboard() {
  const inventory = [
    { id: 'prod1', name: 'Nex-X Headphones', stock: 15, price: '$299.99', status: 'In Stock' },
    { id: 'prod2', name: 'Nebula Smart Watch', stock: 45, price: '$169.99', status: 'Low Stock' },
    { id: 'prod5', name: 'Atlas Ultra Laptop', stock: 8, price: '$1499.00', status: 'Critical' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-headline font-bold">Seller <span className="text-primary">Console</span></h1>
            <p className="text-muted-foreground">Monitor sales, inventory, and analytics for your brand.</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" className="gap-2 rounded-xl">
              <Settings className="w-4 h-4" /> Store Settings
            </Button>
            <Button className="gap-2 bg-primary hover:bg-primary/90 rounded-xl">
              <Plus className="w-4 h-4" /> Add New Product
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Monthly Revenue', value: '$24,582.00', icon: BarChart3, color: 'text-primary', trend: '+18.4%', up: true },
            { label: 'Active Orders', value: '14', icon: Truck, color: 'text-accent', trend: '+2.5%', up: true },
            { label: 'Stock Items', value: '1,204', icon: Box, color: 'text-emerald-400', trend: '-4.1%', up: false },
            { label: 'Store Rating', value: '4.8/5', icon: TrendingUp, color: 'text-amber-400', trend: '+0.1%', up: true }
          ].map((stat, i) => (
            <Card key={i} className="glass-card border-none rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className={`p-3 bg-white/5 rounded-2xl ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-bold ${stat.up ? 'text-emerald-400' : 'text-destructive'}`}>
                    {stat.trend} {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  </div>
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-headline font-bold tracking-tight">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 glass-card border-none rounded-[2.5rem]">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 px-8 py-6">
              <CardTitle className="text-xl font-headline font-bold">Inventory Overview</CardTitle>
              <Button variant="ghost" className="text-primary text-xs font-bold uppercase tracking-widest">Manage All</Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="px-8 font-bold text-muted-foreground uppercase text-[10px]">Product Name</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px]">Price</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px]">Stock</TableHead>
                    <TableHead className="font-bold text-muted-foreground uppercase text-[10px]">Status</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inventory.map((item) => (
                    <TableRow key={item.id} className="border-white/5 hover:bg-white/5 transition-colors">
                      <TableCell className="px-8 font-bold text-lg">{item.name}</TableCell>
                      <TableCell className="font-medium">{item.price}</TableCell>
                      <TableCell className="font-bold">{item.stock}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          item.status === 'In Stock' ? 'border-emerald-500/50 text-emerald-500' :
                          item.status === 'Low Stock' ? 'border-amber-500/50 text-amber-500' :
                          'border-destructive/50 text-destructive'
                        }>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right px-8">
                        <Button variant="ghost" size="sm" className="font-bold text-xs uppercase text-primary">Edit</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="glass-card border-none rounded-[2.5rem] bg-gradient-to-br from-primary/20 to-accent/10">
              <CardContent className="p-8">
                <h3 className="text-2xl font-headline font-bold mb-4">Grow Your Brand</h3>
                <p className="text-muted-foreground mb-8 text-sm leading-relaxed">Boost your product visibility with AI-targeted ad campaigns and optimized descriptions.</p>
                <Button className="w-full h-14 bg-primary rounded-2xl font-bold text-lg shadow-xl shadow-primary/20">Launch AI Campaign</Button>
              </CardContent>
            </Card>

            <Card className="glass-card border-none rounded-[2.5rem]">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-xl font-headline font-bold">Recent Insights</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <TrendingUp className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <p className="text-sm font-bold mb-1">High Demand Alert</p>
                    <p className="text-xs text-muted-foreground">Electronics searches are up 40% in your region. Consider restock.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                  <Package className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <p className="text-sm font-bold mb-1">New Batch Arriving</p>
                    <p className="text-xs text-muted-foreground">Shipment #NX-420 is arriving tomorrow at the warehouse.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
