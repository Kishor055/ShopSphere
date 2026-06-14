"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import ShoppingAssistant from '@/components/ai/shopping-assistant';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, SearchX, Globe, Sparkles, Mail, ShieldCheck, Laptop, Shirt, Utensils, BookOpen, Dumbbell, ShoppingBasket, Zap } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';

const CATEGORY_ICONS: Record<string, any> = {
  'Electronics': Laptop,
  'Fashion': Shirt,
  'Home & Kitchen': Utensils,
  'Books': BookOpen,
  'Beauty': Sparkles,
  'Fitness': Dumbbell,
  'Groceries': ShoppingBasket,
};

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
        <>
          <section className="container mx-auto px-4 py-8">
            <Carousel opts={{ loop: true }} className="w-full rounded-[2rem] overflow-hidden shadow-2xl">
              <CarouselContent>
                {[
                  {
                    badge: "NexCart Exclusives",
                    title: "Next-Gen Performance",
                    desc: "Upgrade your professional workflow with Atlas Ultra Series.",
                    cta: "Explore Now",
                    color: "from-blue-600 to-indigo-900"
                  },
                  {
                    badge: "Flash Sale Live",
                    title: "Premium Tech Drops",
                    desc: "Up to 40% off on industry-leading noise cancelling audio.",
                    cta: "Shop Deals",
                    color: "from-purple-600 to-blue-800"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className={`relative h-[450px] flex items-center bg-gradient-to-br ${slide.color} text-white p-12 lg:p-24`}>
                      <div className="absolute inset-0 hero-gradient opacity-30" />
                      <div className="max-w-2xl relative z-10">
                        <Badge className="bg-white/20 text-white border-white/30 mb-6 px-4 py-1 text-xs rounded-full uppercase tracking-widest font-bold">
                          {slide.badge}
                        </Badge>
                        <h2 className="text-5xl lg:text-7xl font-headline font-bold mb-6 leading-none">
                          {slide.title}
                        </h2>
                        <p className="text-xl text-white/80 mb-10 leading-relaxed">
                          {slide.desc}
                        </p>
                        <Button size="lg" className="h-14 px-8 rounded-xl bg-white text-primary hover:bg-white/90 font-bold" asChild>
                          <Link href="#catalog">{slide.cta} <ArrowRight className="ml-2 w-4 h-4" /></Link>
                        </Button>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </section>

          <section className="container mx-auto px-4 py-12">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold font-headline uppercase tracking-widest text-primary">Explore Categories</h3>
              <Button variant="link" asChild className="text-muted-foreground"><Link href="/categories">View All</Link></Button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
              {CATEGORIES.filter(c => c !== 'All').map(cat => {
                const Icon = CATEGORY_ICONS[cat] || Sparkles;
                return (
                  <Button
                    key={cat}
                    variant="ghost"
                    onClick={() => setSelectedCategory(cat)}
                    className={`h-auto flex-col gap-4 p-8 rounded-[2rem] transition-all hover:scale-105 border ${selectedCategory === cat ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-card border-transparent shadow-sm'}`}
                  >
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedCategory === cat ? 'bg-primary text-white' : 'bg-secondary text-muted-foreground'}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest">{cat}</span>
                  </Button>
                );
              })}
            </div>
          </section>

          <div className="container mx-auto px-4">
            <AIRecommendations />
          </div>
        </>
      )}

      <div className="container mx-auto px-4">
        <section id="catalog" className="py-12">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-12">
            <div>
              <h2 className="text-3xl font-headline font-bold">
                {searchQuery ? `Search Results for "${searchQuery}"` : 'Premium Catalog'}
              </h2>
              <div className="h-1 w-12 bg-primary mt-3 rounded-full" />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'All' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('All')}
                className="rounded-full h-9 px-6 text-xs font-bold uppercase tracking-widest"
              >
                All
              </Button>
              {CATEGORIES.filter(c => c !== 'All').map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full h-9 px-6 text-xs font-bold uppercase tracking-widest"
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
            <div className="text-center py-32 bg-secondary/20 rounded-[3rem]">
              <SearchX className="w-12 h-12 text-muted-foreground/30 mx-auto mb-6" />
              <h3 className="text-2xl font-bold mb-2">No matching items found.</h3>
              <p className="text-muted-foreground mb-8">Try adjusting your filters to find what you're looking for.</p>
              <Button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}>Reset Marketplace</Button>
            </div>
          )}
        </section>

        {!searchQuery && (
          <section className="py-24">
            <div className="bg-primary rounded-[3rem] p-12 lg:p-24 text-white text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Zap className="w-64 h-64" />
              </div>
              <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="text-4xl lg:text-6xl font-headline font-bold mb-6">Join the NexGen List</h2>
                <p className="text-xl text-white/80 mb-10 leading-relaxed">
                  Unlock early access to tech drops and AI-curated shopping reports.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                  <input 
                    type="email" 
                    placeholder="Enter email address" 
                    className="flex-1 bg-white/10 border border-white/20 rounded-xl px-6 h-14 text-white placeholder:text-white/40 outline-none focus:ring-2 focus:ring-white/30"
                  />
                  <Button size="lg" className="h-14 px-8 rounded-xl bg-white text-primary hover:bg-white/90 font-bold">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
      
      <footer className="pt-24 pb-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">N</div>
                <span className="font-bold text-xl tracking-tighter">NexCart</span>
              </Link>
              <p className="text-muted-foreground max-w-xs leading-relaxed mb-8">
                Defining the future of e-commerce with intelligent discovery and premium curation.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-[10px] tracking-[0.2em] text-primary">Explore</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="hover:text-primary transition-colors cursor-pointer">Electronics</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Fashion</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Home Center</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-[10px] tracking-[0.2em] text-primary">Company</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="hover:text-primary transition-colors cursor-pointer">Our Story</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Sellers</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-[10px] tracking-[0.2em] text-primary">Support</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="hover:text-primary transition-colors cursor-pointer">Help Center</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Shipping</li>
                <li className="hover:text-primary transition-colors cursor-pointer">Privacy</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-muted-foreground">
            <p>© 2024 NexCart Global. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="hover:text-primary cursor-pointer">Terms</span>
              <span className="hover:text-primary cursor-pointer">Privacy</span>
              <span className="hover:text-primary cursor-pointer">Cookies</span>
            </div>
          </div>
        </div>
      </footer>

      <ShoppingAssistant />
    </div>
  );
}