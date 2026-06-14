
"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Zap, Timer, Coins, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DealsPage() {
  const dealProducts = MOCK_PRODUCTS.filter(p => p.onSale);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        {/* Flipkart Style Flash Sale Banner */}
        <div className="relative w-full h-48 rounded-[2rem] overflow-hidden mb-12 bg-gradient-to-r from-[#fb641b] to-[#ff9f00] flex items-center p-12 text-white">
          <div className="z-10 space-y-2">
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              <Zap className="w-3 h-3 fill-current" /> Live Now
            </div>
            <h1 className="text-5xl font-headline font-bold">Mega Flash Sale</h1>
            <p className="text-white/80 font-medium">Earn double NexCoins on all featured deals today!</p>
          </div>
          <div className="ml-auto hidden md:flex items-center gap-6">
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold mb-1">04</div>
              <span className="text-[10px] uppercase font-bold text-white/60">Hrs</span>
            </div>
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold mb-1">22</div>
              <span className="text-[10px] uppercase font-bold text-white/60">Min</span>
            </div>
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md w-14 h-14 rounded-2xl flex items-center justify-center text-2xl font-bold mb-1">18</div>
              <span className="text-[10px] uppercase font-bold text-white/60">Sec</span>
            </div>
          </div>
          <Zap className="absolute -right-10 -bottom-10 w-64 h-64 text-white/10 rotate-12" />
        </div>

        {/* NexCoins Hub Promotion */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="md:col-span-2 bg-[#2874f0] rounded-3xl p-8 text-white flex items-center justify-between group cursor-pointer">
             <div className="space-y-4">
               <h3 className="text-2xl font-headline font-bold">NexCoins Rewards Hub</h3>
               <p className="text-white/70 text-sm max-w-md">Redeem your coins for instant discounts on premium tech. Every 10 coins = $1 OFF.</p>
               <Button className="bg-white text-[#2874f0] font-bold rounded-xl hover:bg-white/90">Redeem Now</Button>
             </div>
             <Coins className="w-32 h-32 text-white/10 group-hover:scale-110 transition-transform" />
          </div>
          <div className="bg-emerald-600 rounded-3xl p-8 text-white flex flex-col justify-between">
            <h3 className="text-xl font-bold">Meesho Style Reseller Mall</h3>
            <p className="text-emerald-100 text-xs">Share these deals with your network and earn instant commission on every successful order.</p>
            <Link href="/dashboard/seller" className="flex items-center justify-between text-xs font-bold uppercase tracking-widest mt-4 group">
               Start Reselling <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-headline font-bold flex items-center gap-3">
             <Timer className="w-6 h-6 text-primary" /> Active Deals
          </h2>
          <div className="flex gap-2">
            <Badge variant="outline" className="rounded-full px-4 border-primary text-primary">Electronics</Badge>
            <Badge variant="outline" className="rounded-full px-4 text-muted-foreground hover:border-primary hover:text-primary cursor-pointer transition-colors">Fashion</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dealProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {dealProducts.length === 0 && (
          <div className="text-center py-20 bg-secondary/20 rounded-3xl border border-dashed">
            <h2 className="text-2xl font-bold mb-2">No active deals</h2>
            <p className="text-muted-foreground">Check back tomorrow for new tech discounts.</p>
          </div>
        )}
      </main>
    </div>
  );
}
