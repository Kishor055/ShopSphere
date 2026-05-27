"use client";

import { useEffect, useState } from 'react';
import Header from '@/components/layout/header';
import { CartItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('charthub_cart');
    if (saved) setItems(JSON.parse(saved));
    setLoading(false);
  }, []);

  const updateQuantity = (id: string, delta: number) => {
    const newItems = items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    });
    setItems(newItems);
    localStorage.setItem('charthub_cart', JSON.stringify(newItems));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const removeItem = (id: string) => {
    const newItems = items.filter(i => i.id !== id);
    setItems(newItems);
    localStorage.setItem('charthub_cart', JSON.stringify(newItems));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax + (subtotal > 0 ? 15 : 0);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-headline font-bold mb-10">Your Shopping <span className="text-primary">Bag</span></h1>

        {items.length === 0 ? (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed border-border">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your bag is empty</h2>
            <p className="text-muted-foreground mb-8">Looks like you haven't discovered anything yet.</p>
            <Button size="lg" asChild className="bg-primary">
              <Link href="/">Discover Innovative Tech</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {items.map(item => (
                <Card key={item.id} className="bg-card border-border/50 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row items-center gap-6 p-4">
                      <div className="relative w-32 h-32 rounded-xl overflow-hidden bg-secondary">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{item.brand}</p>
                        <div className="flex items-center justify-center sm:justify-start gap-4">
                          <div className="flex items-center border rounded-lg overflow-hidden h-10">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-full rounded-none px-2"
                              onClick={() => updateQuantity(item.id, -1)}
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-10 text-center font-medium">{item.quantity}</span>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-full rounded-none px-2"
                              onClick={() => updateQuantity(item.id, 1)}
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-destructive hover:bg-destructive/10"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold">${(item.price * item.quantity).toFixed(2)}</p>
                        <p className="text-xs text-muted-foreground">${item.price.toFixed(2)} each</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="lg:col-span-1">
              <Card className="bg-secondary/30 border-none sticky top-24">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-headline font-bold mb-6">Order Summary</h3>
                  <div className="space-y-4 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. Tax (12%)</span>
                      <span className="font-medium">${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping Fee</span>
                      <span className="font-medium">$15.00</span>
                    </div>
                  </div>
                  <Separator className="mb-6 bg-border" />
                  <div className="flex justify-between text-xl font-bold mb-8">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                  <Button size="lg" className="w-full h-14 bg-primary hover:bg-primary/90 gap-2">
                    Secure Checkout <ArrowRight className="w-5 h-5" />
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-4">
                    Taxes calculated at checkout based on location.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}