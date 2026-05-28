
"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Layers, Zap, ShieldCheck, SearchX } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useSearchParams } from 'next/navigation';

export default function Home() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Sync category with URL if present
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
    <div className="min-h-screen pb-20">
      <Header />
      
      {/* Hero Section */}
      {!searchQuery && selectedCategory === 'All' && (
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
              <Button size="lg" className="h-14 px-8 text-lg gap-2 bg-primary hover:bg-primary/90" asChild>
                <a href="#catalog">Browse Marketplace <ArrowRight className="w-5 h-5" /></a>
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
      )}

      {/* Recommendations */}
      {!searchQuery && (
        <div className="container mx-auto px-4">
          <AIRecommendations />
        </div>
      )}

      {/* Main Catalog */}
      <section id="catalog" className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl font-headline font-bold mb-2">
              {searchQuery ? `Search Results for "${searchQuery}"` : selectedCategory === 'All' ? 'Featured Products' : selectedCategory}
            </h2>
            <p className="text-muted-foreground">
              {searchQuery ? `Found ${filteredProducts.length} items matching your search.` : 'Premium gear handpicked for your professional setup.'}
            </p>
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

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 bg-secondary/10 rounded-3xl border-2 border-dashed border-border/50">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <SearchX className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-bold mb-2">No products found</h3>
            <p className="text-muted-foreground mb-8">Try adjusting your filters or search terms.</p>
            <Button variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>
              Clear all filters
            </Button>
          </div>
        )}
      </section>
      
      <Toaster />
    </div>
  );
}
