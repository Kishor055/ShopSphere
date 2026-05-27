"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { ArrowRight, Layers, Zap, ShieldCheck } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen pb-20">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10" />
        
        <div className="container mx-auto px-4 text-center">
          <Badge variant="outline" className="mb-6 border-primary/50 text-primary py-1 px-4 text-sm font-medium">
            New Summer Collection 2024
          </Badge>
          <h1 className="text-5xl lg:text-7xl font-headline font-bold mb-6 max-w-4xl mx-auto leading-tight">
            Elevate Your Digital <span className="text-primary">Workflow</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            ChartHub brings you the world's most innovative technology, curated for creators, engineers, and digital nomads.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="h-14 px-8 text-lg gap-2 bg-primary hover:bg-primary/90">
              Browse Marketplace <ArrowRight className="w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg">
              View Analytics
            </Button>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border/50 pt-12">
            {[
              { icon: Zap, label: 'Instant Delivery' },
              { icon: ShieldCheck, label: 'Secure Checkout' },
              { icon: Layers, label: 'Quality Tested' },
              { icon: ShieldCheck, label: 'Expert Support' }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="font-medium text-muted-foreground">{feature.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <div className="container mx-auto px-4">
        <AIRecommendations />
      </div>

      {/* Main Catalog */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-headline font-bold mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Premium gear handpicked for your professional setup.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'secondary'}
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      
      <Toaster />
    </div>
  );
}