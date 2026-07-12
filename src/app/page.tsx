"use client";

import Header from '@/components/layout/header';
import ProductCard from '@/components/products/product-card';
import AIRecommendations from '@/components/products/ai-recommendations';
import FilterSidebar from '@/components/products/filter-sidebar';
import ComparisonDrawer from '@/components/products/comparison-drawer';
import { MOCK_PRODUCTS, CATEGORIES } from '@/lib/mock-data';
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from '@/components/ui/carousel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Smartphone, 
  Shirt, 
  Home as HomeIcon, 
  ShoppingCart, 
  Sparkles, 
  BookOpen, 
  Armchair, 
  Watch, 
  Gamepad2, 
  Dumbbell, 
  Car, 
  Dog,
  Zap,
  Clock,
  History,
  TrendingUp,
  Award,
  ChevronDown,
  ArrowRight
} from 'lucide-react';

const CATEGORY_ICONS: Record<string, any> = {
  'Mobiles': Smartphone,
  'Fashion': Shirt,
  'Home & Kitchen': HomeIcon,
  'Grocery': ShoppingCart,
  'Beauty': Sparkles,
  'Books': BookOpen,
  'Furniture': Armchair,
  'Watches': Watch,
  'Toys': Gamepad2,
  'Sports': Dumbbell,
  'Automotive': Car,
  'Pet Supplies': Dog,
};

export default function Home() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2500]);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat && CATEGORIES.includes(cat)) {
      setSelectedCategory(cat);
    }
    const query = searchParams.get('q');
    if (query) setSearchQuery(query);

    const saved = localStorage.getItem('shopsphere_history');
    if (saved) setRecentlyViewed(JSON.parse(saved));

    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory;
      const searchMatch = !searchQuery || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const priceMatch = p.price >= priceRange[0] && p.price <= priceRange[1];
      const ratingMatch = selectedRating === null || p.rating >= selectedRating;
      
      return categoryMatch && searchMatch && brandMatch && priceMatch && ratingMatch;
    });
  }, [selectedCategory, searchQuery, selectedBrands, priceRange, selectedRating]);

  const handleFilterChange = (updates: any) => {
    if ('brands' in updates) setSelectedBrands(updates.brands);
    if ('price' in updates) setPriceRange(updates.price);
    if ('rating' in updates) setSelectedRating(updates.rating);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#020617] pb-20">
      <Header />
      
      <main className="max-w-[1800px] mx-auto">
        {/* Immersive Hero Portal */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative mb-20">
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {[
                  {
                    image: "https://picsum.photos/seed/sph-hero-1/1920/800",
                    title: "Innovation Without Limits",
                    desc: "Discover the flagship hardware that powers the world's most productive workflows.",
                    hint: "futuristic computer hardware"
                  },
                  {
                    image: "https://picsum.photos/seed/sph-hero-2/1920/800",
                    title: "The Future of Style",
                    desc: "Redefining fashion through sustainable enterprise-grade textiles and global aesthetics.",
                    hint: "luxury fashion runway"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[500px] md:h-[750px] w-full group overflow-hidden">
                      <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover transition-transform duration-[20s] group-hover:scale-110 scale-105"
                        data-ai-hint={slide.hint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] dark:from-[#020617] via-black/20 to-transparent" />
                      <div className="absolute inset-0 flex items-center px-12 md:px-32">
                        <div className="max-w-3xl space-y-8 animate-in slide-in-from-bottom-20 duration-1000">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-primary/20 text-primary border-primary/30 font-bold px-6 py-1.5 uppercase tracking-[0.4em] backdrop-blur-xl rounded-full">Elite Catalog 2024</Badge>
                          </div>
                          <h2 className="text-6xl md:text-8xl font-headline font-black text-white leading-[0.9] tracking-tighter drop-shadow-2xl">{slide.title}</h2>
                          <p className="text-2xl text-gray-200 font-medium max-w-xl leading-relaxed drop-shadow-lg">{slide.desc}</p>
                          <div className="flex gap-6">
                            <Button size="lg" className="h-16 px-12 rounded-2xl bg-white text-black hover:bg-primary hover:text-white transition-all font-black text-xl shadow-2xl group/btn">
                               Explore Now <Zap className="ml-3 w-6 h-6 group-hover/btn:fill-current" />
                            </Button>
                            <Button size="lg" variant="outline" className="h-16 px-12 rounded-2xl border-white/40 text-white hover:bg-white/10 backdrop-blur-md transition-all font-black text-xl shadow-2xl">
                               Watch Launch
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex left-12 w-16 h-16 bg-white/5 backdrop-blur-xl border-white/10 text-white hover:bg-primary transition-all rounded-3xl" />
              <CarouselNext className="hidden md:flex right-12 w-16 h-16 bg-white/5 backdrop-blur-xl border-white/10 text-white hover:bg-primary transition-all rounded-3xl" />
            </Carousel>

            {/* Premium Category Glass Navigation */}
            <div className="relative -mt-32 z-30 px-12">
              <div className="bg-white/70 dark:bg-black/40 backdrop-blur-3xl border border-white/20 dark:border-white/5 p-12 rounded-[4rem] shadow-[0_40px_120px_rgba(0,0,0,0.15)] flex items-center justify-between gap-8 overflow-x-auto no-scrollbar">
                {CATEGORIES.filter(c => c !== 'All').map(cat => {
                  const Icon = CATEGORY_ICONS[cat] || Sparkles;
                  return (
                    <Link 
                      key={cat} 
                      href={`/?category=${cat}`} 
                      className="flex flex-col items-center gap-5 group min-w-[140px]"
                    >
                      <div className="w-20 h-20 rounded-[2.5rem] bg-gray-50/50 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_20px_40px_rgba(37,99,235,0.4)] group-hover:scale-110 transition-all duration-500">
                        <Icon className="w-10 h-10 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-[13px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em] group-hover:text-primary transition-colors">{cat}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="px-12 flex gap-12">
          <FilterSidebar 
            onFilterChange={handleFilterChange}
            selectedBrand={selectedBrands}
            priceRange={priceRange}
            selectedRating={selectedRating}
          />

          <div className="flex-1 space-y-20">
            <AIRecommendations />
            
            {/* Pick Up Where You Left Off */}
            {recentlyViewed.length > 0 && (
              <section className="bg-white dark:bg-white/5 p-10 rounded-[4rem] border border-gray-100 dark:border-white/5 shadow-2xl">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl">
                      <History className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black tracking-tight">Return to Discovery</h3>
                      <p className="text-muted-foreground font-medium">Synced across your ShopSphere global account.</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="text-sm font-black uppercase tracking-widest text-primary hover:bg-primary/5 px-6 h-12 rounded-xl">Clear Session</Button>
                </div>
                <div className="flex gap-10 overflow-x-auto no-scrollbar pb-6">
                  {recentlyViewed.map(id => {
                    const product = MOCK_PRODUCTS.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <Link key={id} href={`/products/${id}`} className="shrink-0 w-44 group">
                        <div className="aspect-square bg-[#f8fafc] dark:bg-white/5 rounded-[3rem] p-6 mb-5 shadow-inner border border-transparent group-hover:border-primary group-hover:shadow-2xl transition-all duration-500">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                        <p className="text-xs font-black line-clamp-1 uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors text-center">{product.name}</p>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Catalog Grid */}
            <section id="catalog" className="bg-white dark:bg-white/5 p-12 rounded-[5rem] shadow-[0_60px_120px_rgba(0,0,0,0.05)] border border-gray-100 dark:border-white/5">
              <div className="mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border-b border-gray-50 dark:border-white/5 pb-10">
                <div className="space-y-2">
                  <h2 className="text-5xl font-black tracking-tighter">
                    {searchQuery ? `Engine Discovery: "${searchQuery}"` : 'ShopSphere Master Collection'}
                  </h2>
                  <p className="text-muted-foreground text-lg font-medium">Real-time marketplace signals suggest these high-value acquisitions.</p>
                </div>
                <div className="flex gap-6 items-center">
                  {(selectedCategory !== 'All' || searchQuery || selectedBrands.length > 0 || selectedRating !== null) && (
                    <Button 
                      variant="ghost"
                      onClick={() => {
                        setSelectedCategory('All');
                        setSearchQuery('');
                        setSelectedBrands([]);
                        setSelectedRating(null);
                        setPriceRange([0, 2500]);
                      }} 
                      className="text-sm font-black uppercase tracking-[0.25em] text-primary hover:bg-primary/5 px-8"
                    >
                      Reset Engine
                    </Button>
                  )}
                  <Badge className="bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 border-none px-8 py-3 rounded-2xl text-xs font-black uppercase tracking-widest">
                    {filteredProducts.length} Premium Results
                  </Badge>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-12">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-8">
                      <Skeleton className="aspect-square w-full rounded-[3.5rem]" />
                      <div className="space-y-4">
                        <Skeleton className="h-6 w-full rounded-full" />
                        <Skeleton className="h-6 w-3/4 rounded-full" />
                        <Skeleton className="h-12 w-1/2 rounded-[1.5rem]" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-12 animate-in fade-in duration-1000">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-52 bg-gray-50/50 dark:bg-white/5 rounded-[6rem] border-2 border-dashed border-gray-200 dark:border-white/10">
                  <div className="w-32 h-32 bg-white dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl">
                     <TrendingUp className="w-12 h-12 text-gray-300" />
                  </div>
                  <h3 className="text-4xl font-black tracking-tight mb-6">No matches located by engine</h3>
                  <p className="text-muted-foreground text-xl mb-14 max-w-lg mx-auto font-medium leading-relaxed">Consider expanding your parameters or exploring our curated 'Flash Deal' nexus.</p>
                  <Button 
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedBrands([]); setSelectedRating(null); }}
                    className="bg-primary hover:bg-primary/90 text-white font-black py-8 px-20 rounded-[2rem] shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 text-xl"
                  >
                    Return to Nexus
                  </Button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ComparisonDrawer />

      <footer className="mt-40 bg-[#0f172a] dark:bg-[#020617] text-white pt-40 pb-20 border-t border-white/5">
        <div className="max-w-[1600px] mx-auto px-12">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-24 mb-32">
            <div className="lg:col-span-2 space-y-12">
               <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-3xl flex items-center justify-center text-[#0f172a] font-black text-4xl shadow-2xl shadow-primary/20">S</div>
                  <span className="font-headline font-black text-5xl tracking-tighter">ShopSphere</span>
               </div>
               <p className="text-gray-400 text-xl leading-relaxed max-w-md">
                  The world's most intelligent commerce ecosystem, synthesized via GenAI and secure enterprise architecture. Redefining global trade for the modern elite.
               </p>
               <div className="flex gap-6">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all cursor-pointer group">
                       <Award className="w-7 h-7 text-gray-400 group-hover:text-white" />
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="space-y-10">
              <h4 className="font-black text-sm uppercase tracking-[0.4em] text-primary">Ecosystem</h4>
              <ul className="space-y-6 text-base font-bold text-gray-500">
                <li><Link href="/about" className="hover:text-white transition-colors">About Corporate</Link></li>
                <li><Link href="/dashboard/seller" className="hover:text-white transition-colors">Launch Brand</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Market Intelligence</li>
                <li className="hover:text-white transition-colors cursor-pointer">Press Nexus</li>
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="font-black text-sm uppercase tracking-[0.4em] text-accent">Governance</h4>
              <ul className="space-y-6 text-base font-bold text-gray-500">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Charter</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Service Terms</Link></li>
                <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Protocol</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Logistics Policy</Link></li>
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="font-black text-sm uppercase tracking-[0.4em] text-emerald-500">Concierge</h4>
              <ul className="space-y-6 text-base font-bold text-gray-500">
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ Center</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Elite Support</li>
                <li className="hover:text-white transition-colors cursor-pointer">Live Exchange</li>
                <li className="hover:text-white transition-colors cursor-pointer">Region Selector</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-20 flex flex-col md:flex-row items-center justify-between gap-10 text-xs text-gray-600 font-black uppercase tracking-[0.5em]">
            <p>© 2024 SHOPSPHERE GLOBAL HOLDINGS, INC. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-16">
               <span className="hover:text-white cursor-pointer transition-colors">SYSTEM: OPERATIONAL</span>
               <span className="hover:text-white cursor-pointer transition-colors">SECURED: AES-256</span>
               <span className="hover:text-white cursor-pointer transition-colors flex items-center gap-2">
                 PWA ACTIVE <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
               </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}