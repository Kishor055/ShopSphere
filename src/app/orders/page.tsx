
"use client";

import Header from '@/components/layout/header';
import { MOCK_ORDERS } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package, Truck, Calendar, MapPin, ChevronRight, Search } from 'lucide-react';
import Image from 'next/image';
import { Input } from '@/components/ui/input';

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-headline font-bold mb-2">Order <span className="text-primary">History</span></h1>
            <p className="text-muted-foreground">Manage and track your recent purchases</p>
          </div>
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search orders..." className="pl-10 bg-secondary/50 border-none" />
          </div>
        </div>

        <div className="space-y-6">
          {MOCK_ORDERS.map(order => (
            <Card key={order.id} className="bg-card border-border/50 overflow-hidden hover:border-primary/30 transition-all">
              <CardHeader className="bg-secondary/20 p-6 flex flex-row items-center justify-between border-b">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Order Placed</p>
                    <p className="text-sm font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Total</p>
                    <p className="text-sm font-bold text-primary">${order.total}</p>
                  </div>
                  <div className="hidden md:block">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Ship To</p>
                    <p className="text-sm font-medium">{order.shippingAddress.city}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Order #</p>
                    <p className="text-sm font-medium">{order.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className={
                    order.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-500 border-none' : 'bg-primary/10 text-primary border-none'
                  }>
                    {order.status}
                  </Badge>
                  <Button variant="ghost" size="sm" className="hidden sm:flex">View Details</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {order.items.map(item => (
                    <div key={item.id} className="p-6 flex items-center gap-6">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-secondary">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-lg mb-1">{item.name}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">{item.description}</p>
                        <div className="flex items-center gap-4 mt-2">
                          <Button size="sm" className="bg-primary/10 text-primary hover:bg-primary/20 h-8 px-3 text-xs">Buy it again</Button>
                          <Button variant="ghost" size="sm" className="h-8 px-3 text-xs">View item</Button>
                        </div>
                      </div>
                      <div className="text-right hidden sm:block">
                        <Button variant="outline" className="gap-2">
                          <Package className="w-4 h-4" /> Track Package
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
