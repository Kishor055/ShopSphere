"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, ShoppingBag, ShieldCheck, SearchX, Globe, Zap, Sparkles, ChevronRight, Mail } from 'lucide-react';
import { Toaster } from '@/components/ui/toaster';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';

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
    <div className="min-h-screen pb-20 overflow-x-hidden selection:bg-primary selection:text-white">
      <Header />
      
      {!searchQuery && selectedCategory === 'All' && (
        <section className="relative">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {[
                {
                  badge: "Spring Collection 2024",
                  title: "Elite Tech Essentials",
                  desc: "Upgrade your workflow with next-generation hardware and software solutions.",
                  cta: "Shop The Drop",
                  color: "from-blue-600/20 to-purple-600/20"
                },
                {
                  badge: "Limited Edition",
                  title: "The Future of Sound",
                  desc: "Experience 360-degree spatial audio with our new Chart-X Pro series.",
                  cta: "Explore Audio",
                  color: "from-emerald-600/20 to-blue-600/20"
                }
              ].map((slide, i) => (
                <CarouselItem key={i}>
                  <div className={`relative h-[500px] lg:h-[700px] flex items-center overflow-hidden bg-gradient-to-br ${slide.color}`}>
                    <div className="absolute inset-0 hero-gradient opacity-60" />
                    <div className="container mx-auto px-4 relative z-10">
                      <div className="max-w-3xl">
                        <Badge className="bg-primary/20 text-primary border-primary/30 mb-6 px-4 py-1.5 text-sm rounded-full">
                          {slide.badge}
                        </Badge>
                        <h1 className="text-6xl lg:text-9xl font-headline font-bold mb-8 tracking-tighter leading-[0.85] text-white">
                          {slide.title.split(' ').map((word, idx) => (
                            <span key={idx} className={idx === 1 ? "gradient-text" : ""}>
                              {word}{' '}
                            </span>
                          ))}
                        </h1>
                        <p className="text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed">
                          {slide.desc}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-5">
                          <Button size="lg" className="h-16 px-10 text-lg rounded-2xl bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/30" asChild>
                            <Link href="#catalog">{slide.cta} <ArrowRight className="ml-2 w-5 h-5" /></Link>
                          </Button>
                          <Button size="lg" variant="outline" className="h-16 px-10 text-lg rounded-2xl border-white/10 hover:bg-white/5 backdrop-blur-md">
                            Learn More
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-8 bg-black/20 border-white/10 text-white hover:bg-black/40" />
            <CarouselNext className="right-8 bg-black/20 border-white/10 text-white hover:bg-black/40" />
          </Carousel>
        </section>
      )}

      <div className="container mx-auto px-4">
        {!searchQuery && (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 py-20 border-b border-white/5 overflow-x-auto no-scrollbar">
            {CATEGORIES.filter(c => c !== 'All').map(cat => (
              <Button
                key={cat}
                variant="ghost"
                onClick={() => setSelectedCategory(cat)}
                className={`h-auto flex-col gap-4 p-6 rounded-3xl transition-all hover:scale-105 ${selectedCategory === cat ? 'bg-primary/10 text-primary ring-1 ring-primary/30' : 'bg-white/5 hover:bg-white/10'}`}
              >
                <div className="w-12 h-12 rounded-2xl bg-background/50 flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest">{cat}</span>
              </Button>
            ))}
          </div>
        )}

        {!searchQuery && <AIRecommendations />}
        
        <section id="catalog" className="py-20">
          <div className="flex flex-col md:flex-row items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <h2 className="text-5xl font-headline font-bold">
                {searchQuery ? `Insights for "${searchQuery}"` : 'The Marketplace'}
              </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-primary to-accent rounded-full" />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'All' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('All')}
                className="rounded-full px-6"
              >
                All Items
              </Button>
              {CATEGORIES.filter(c => c !== 'All').map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category)}
                  className="rounded-full px-6"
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
            <div className="text-center py-40 glass-card rounded-[3rem]">
              <div className="w-20 h-20 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-8">
                <SearchX className="w-10 h-10 text-muted-foreground/50" />
              </div>
              <h3 className="text-3xl font-bold mb-3">No results matched your search.</h3>
              <p className="text-muted-foreground mb-10 max-w-md mx-auto">Try adjusting your keywords or filters to discover our premium inventory.</p>
              <Button size="lg" variant="outline" onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="rounded-2xl border-white/10">
                Reset Marketplace Insights
              </Button>
            </div>
          )}
        </section>

        {/* Newsletter Section */}
        {!searchQuery && (
          <section className="py-20">
            <div className="glass-card rounded-[3rem] p-12 lg:p-20 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Mail className="w-64 h-64 text-primary -rotate-12" />
              </div>
              <div className="max-w-2xl relative z-10">
                <h2 className="text-5xl font-headline font-bold mb-6">Join the NexGen <br /><span className="gradient-text">Elite List</span></h2>
                <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
                  Get exclusive access to pre-market tech drops, personalized AI shopping reports, and member-only pricing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="email" 
                    placeholder="Enter your enterprise email..." 
                    className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 h-16 text-lg focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                  />
                  <Button size="lg" className="h-16 px-10 text-lg rounded-2xl bg-primary hover:bg-primary/90">
                    Subscribe Now
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-6 flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-primary" /> We respect your privacy. Unsubscribe anytime.
                </p>
              </div>
            </div>
          </section>
        )}
      </div>
      
      <footer className="pt-32 pb-12 border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-white font-bold text-xl">N</div>
                <span className="font-headline font-bold text-2xl tracking-tighter">Nex<span className="text-primary">Cart</span></span>
              </Link>
              <p className="text-muted-foreground max-w-sm leading-relaxed mb-8">
                The world's most intelligent marketplace platform. Built for the future of commerce.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer">
                  <Globe className="w-4 h-4" />
                </div>
                {/* Social icons placeholder */}
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Shop</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="hover:text-white transition-colors cursor-pointer">Electronics</li>
                <li className="hover:text-white transition-colors cursor-pointer">Fashion</li>
                <li className="hover:text-white transition-colors cursor-pointer">Home & Living</li>
                <li className="hover:text-white transition-colors cursor-pointer">Exclusives</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
                <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
                <li className="hover:text-white transition-colors cursor-pointer">Sustainability</li>
                <li className="hover:text-white transition-colors cursor-pointer">Press</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-primary">Support</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="hover:text-white transition-colors cursor-pointer">Help Center</li>
                <li className="hover:text-white transition-colors cursor-pointer">Shipping Policy</li>
                <li className="hover:text-white transition-colors cursor-pointer">Returns</li>
                <li className="hover:text-white transition-colors cursor-pointer">Track Order</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground">
            <p>© 2024 NexCart Enterprise. All rights reserved.</p>
            <div className="flex gap-8">
              <span className="hover:text-white cursor-pointer">Privacy Policy</span>
              <span className="hover:text-white cursor-pointer">Terms of Service</span>
              <span className="hover:text-white cursor-pointer">Cookies</span>
            </div>
          </div>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}