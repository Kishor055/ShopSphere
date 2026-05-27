"use client";

import Header from '@/components/layout/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  BarChart3, 
  Package, 
  Settings, 
  CreditCard, 
  Clock, 
  ChevronRight,
  TrendingUp,
  Users
} from 'lucide-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';

export default function Dashboard() {
  const recentOrders = [
    { id: '#CH-9210', date: 'Oct 12, 2023', total: '$424.98', status: 'Delivered' },
    { id: '#CH-9211', date: 'Oct 14, 2023', total: '$1,299.99', status: 'Processing' },
    { id: '#CH-9212', date: 'Oct 15, 2023', total: '$89.99', status: 'Shipped' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="text-4xl font-headline font-bold">Command <span className="text-primary">Center</span></h1>
            <p className="text-muted-foreground">Welcome back, Alex. Here's your account overview.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Settings className="w-4 h-4" /> Account Settings
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: 'Total Orders', value: '12', icon: Package, color: 'text-blue-400' },
            { label: 'Active Subscriptions', value: '2', icon: CreditCard, color: 'text-purple-400' },
            { label: 'Wishlist Items', value: '45', icon: TrendingUp, color: 'text-emerald-400' },
            { label: 'Store Credit', value: '$124.00', icon: BarChart3, color: 'text-amber-400' }
          ].map((stat, i) => (
            <Card key={i} className="bg-card border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 bg-secondary rounded-lg ${stat.color}`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <Badge variant="secondary" className="text-[10px]">+12.5%</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <Card className="bg-card border-border/50">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-xl font-headline">Recent Orders</CardTitle>
                <Button variant="ghost" size="sm" className="text-primary text-xs">View All</Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border hover:bg-transparent">
                      <TableHead>Order ID</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order.id} className="border-border hover:bg-secondary/20">
                        <TableCell className="font-medium">{order.id}</TableCell>
                        <TableCell className="text-muted-foreground">{order.date}</TableCell>
                        <TableCell>{order.total}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            order.status === 'Delivered' ? 'border-emerald-500/50 text-emerald-500' :
                            order.status === 'Processing' ? 'border-amber-500/50 text-amber-500' :
                            'border-blue-500/50 text-blue-500'
                          }>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon">
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Activity Log */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-xl font-headline">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="secondary" className="w-full justify-start gap-3 h-12">
                  <Package className="w-4 h-4" /> Track Active Shipments
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-3 h-12">
                  <CreditCard className="w-4 h-4" /> Manage Payment Methods
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-3 h-12">
                  <Clock className="w-4 h-4" /> Purchase History
                </Button>
                <Button variant="secondary" className="w-full justify-start gap-3 h-12">
                  <Users className="w-4 h-4" /> Support Tickets
                </Button>
              </CardContent>
            </Card>
            
            <Card className="mt-8 bg-primary/10 border-primary/20">
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2 text-primary">Upgrade to Pro</h4>
                <p className="text-sm text-muted-foreground mb-4">Get early access to tech drops and 0% financing on all purchases.</p>
                <Button className="w-full bg-primary text-primary-foreground">Upgrade Now</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}