
"use client";

import { useEffect, useState } from 'react';
import Header from '@/components/layout/header';
import { Product } from '@/lib/types';
import ProductCard from '@/components/products/product-card';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function WishlistPage() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('charthub_wishlist');
    if (saved) setItems(JSON.parse(saved));
    
    const update = () => {
      const current = localStorage.getItem('charthub_wishlist');
      if (current) setItems(JSON.parse(current));
    };
    window.addEventListener('wishlist-updated', update);
    return () => window.removeEventListener('wishlist-updated', update);
  }, []);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-destructive/10 rounded-2xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-destructive fill-destructive" />
          </div>
          <h1 className="text-4xl font-headline font-bold">My <span className="text-primary">Wishlist</span></h1>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-32 bg-secondary/10 rounded-[3rem] border border-dashed border-border/50">
            <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">Save items you love to keep track of them here.</p>
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
              <Link href="/">Explore Marketplace</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {items.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
