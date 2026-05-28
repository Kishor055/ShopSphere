
"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Zap } from 'lucide-react';

export default function DealsPage() {
  const dealProducts = MOCK_PRODUCTS.filter(p => p.onSale);

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="flex items-center gap-4 mb-8">
          <Badge className="bg-accent text-accent-foreground px-4 py-1.5 rounded-full flex gap-2 items-center">
            <Zap className="w-4 h-4" /> Flash Sale
          </Badge>
          <h1 className="text-4xl font-headline font-bold">Today's <span className="text-primary">Tech Deals</span></h1>
        </div>
        
        <p className="text-muted-foreground mb-12 max-w-2xl">High-end hardware at unmatched prices. These offers are updated daily and available for a limited time only.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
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
