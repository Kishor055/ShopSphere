
"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ShoppingCart, ShieldCheck, SearchX, Globe, Zap, Sparkles } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    }
    const query = searchParams.get('q');
    if (query) setSearchQuery(query);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const searchMatch = !searchQuery || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen pb-20 overflow-x-hidden">
      <Header />
      
      {!searchQuery && selectedCategory === 'All' && (
        <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48">
          <div className="container mx-auto px-4 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm font-medium text-accent">Introducing NexCart 2.0</span>
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-headline font-bold mb-8 tracking-tighter leading-[0.9]">
              Shop <span className="gradient-text">Smarter.</span><br />
              Live Better.
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              Experience the world's most intelligent marketplace. AI-driven discovery, 
              enterprise-grade security, and lightning-fast logistics.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <Button size="lg" className="h-16 px-10 text-lg gap-2 bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/40 rounded-2xl" asChild>
                <Link href="#catalog" className="flex items-center gap-2">
                  Explore Enterprise Catalog <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-2xl border-white/10 hover:bg-white/5">
                Join NexCart Prime
              </Button>
            </div>
            
            <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-16">
              {[
                { icon: Zap, label: 'Instant Delivery', sub: 'Under 24 Hours' },
                { icon: ShieldCheck, label: 'NexGuard™', sub: 'Purchase Protection' },
                { icon: Sparkles, label: 'AI Discovery', sub: 'Smart Recommendations' },
                { icon: Globe, label: 'Global Sourcing', sub: 'Premium Brands' }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{feature.label}</h4>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">{feature.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="container mx-auto px-4">
        {!searchQuery && <AIRecommendations />}
        
        <section id="catalog" className="py-20">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
            <div>
              <h2 className="text-4xl font-headline font-bold mb-4">
                {searchQuery ? `Insights for "${searchQuery}"` : 'Marketplace Hub'}
              </h2>
              <div className="h-1 w-20 bg-primary rounded-full" />
            </div>
            
            <div className="flex flex-wrap gap-3">
              {CATEGORIES.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'secondary'}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-6 ${selectedCategory === category ? 'bg-primary' : 'bg-white/5 hover:bg-white/10'}`}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32 glass-card rounded-[3rem]">
              <SearchX className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2">The catalog is evolving.</h3>
              <p className="text-muted-foreground mb-8">We couldn't find items matching your query.</p>
              <Button variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="rounded-xl border-white/10">
                Reset Insights
              </Button>
            </div>
          )}
        </section>
      </div>
      
      <Toaster />
    </div>
  );
}
