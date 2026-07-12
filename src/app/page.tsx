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

    const timer = setTimeout(() => setIsLoading(false), 1200);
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
    <div className="min-h-screen bg-background pb-32">
      <Header />
      
      <main className="max-w-[1800px] mx-auto">
        {/* Cinematic Hero Portal */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative mb-24">
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {[
                  {
                    image: "https://picsum.photos/seed/sph-hero-1/1920/800",
                    title: "Innovation Redefined",
                    desc: "Explore the flagship architecture that drives the next generation of enterprise performance.",
                    hint: "futuristic technology",
                    color: "from-blue-600/20"
                  },
                  {
                    image: "https://picsum.photos/seed/sph-hero-2/1920/800",
                    title: "The Future of Tastes",
                    desc: "Curated lifestyle essentials synthesized for the modern global professional.",
                    hint: "luxury design",
                    color: "from-purple-600/20"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[600px] md:h-[800px] w-full group overflow-hidden">
                      <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover transition-transform duration-[30s] group-hover:scale-110 scale-100"
                        data-ai-hint={slide.hint}
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-transparent`} />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                      <div className="absolute inset-0 flex items-center px-12 md:px-40">
                        <div className="max-w-4xl space-y-10 animate-in slide-in-from-bottom-20 fade-in duration-1000">
                          <div className="flex items-center gap-4">
                            <Badge className="bg-primary text-white border-none font-black px-8 py-2 uppercase tracking-[0.5em] text-[10px] rounded-full shadow-2xl shadow-primary/20">Elite Catalog 2024</Badge>
                          </div>
                          <h2 className="text-7xl md:text-9xl font-headline font-black text-white leading-[0.85] tracking-tighter drop-shadow-2xl">
                            {slide.title.split(' ')[0]} <br />
                            <span className="text-primary">{slide.title.split(' ')[1]}</span>
                          </h2>
                          <p className="text-2xl text-gray-200 font-medium max-w-2xl leading-relaxed drop-shadow-lg opacity-90">{slide.desc}</p>
                          <div className="flex gap-8 pt-4">
                            <Button size="lg" className="h-20 px-16 rounded-[2rem] bg-white text-black hover:bg-primary hover:text-white transition-all font-black text-2xl shadow-2xl group/btn overflow-hidden relative">
                               <span className="relative z-10 flex items-center">Explore Nexus <Zap className="ml-4 w-7 h-7 group-hover/btn:fill-current" /></span>
                            </Button>
                            <Button size="lg" variant="outline" className="h-20 px-16 rounded-[2rem] border-white/30 text-white hover:bg-white/10 backdrop-blur-3xl transition-all font-black text-2xl shadow-2xl">
                               Watch Reveal
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden xl:flex left-12 w-20 h-20 bg-white/5 backdrop-blur-3xl border-white/10 text-white hover:bg-primary transition-all rounded-[2rem]" />
              <CarouselNext className="hidden xl:flex right-12 w-20 h-20 bg-white/5 backdrop-blur-3xl border-white/10 text-white hover:bg-primary transition-all rounded-[2rem]" />
            </Carousel>

            {/* Premium Category Glass Navigation */}
            <div className="relative -mt-36 z-30 px-12">
              <div className="bg-white/80 dark:bg-black/40 backdrop-blur-3xl border border-white/20 dark:border-white/5 p-12 rounded-[4.5rem] shadow-[0_40px_120px_rgba(0,0,0,0.15)] flex items-center justify-between gap-10 overflow-x-auto no-scrollbar">
                {CATEGORIES.filter(c => c !== 'All').map(cat => {
                  const Icon = CATEGORY_ICONS[cat] || Sparkles;
                  return (
                    <Link 
                      key={cat} 
                      href={`/?category=${cat}`} 
                      className="flex flex-col items-center gap-6 group min-w-[140px] shrink-0"
                    >
                      <div className="w-24 h-24 rounded-[3rem] bg-gray-50/80 dark:bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_25px_50px_rgba(37,99,235,0.4)] group-hover:-translate-y-2 transition-all duration-500">
                        <Icon className="w-12 h-12 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-sm font-black text-gray-500 dark:text-gray-400 uppercase tracking-[0.25em] group-hover:text-primary transition-colors">{cat}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="px-12 flex gap-16 mt-20">
          <FilterSidebar 
            onFilterChange={handleFilterChange}
            selectedBrand={selectedBrands}
            priceRange={priceRange}
            selectedRating={selectedRating}
          />

          <div className="flex-1 space-y-24">
            <AIRecommendations />
            
            {/* Pick Up Where You Left Off */}
            {recentlyViewed.length > 0 && (
              <section className="bg-white dark:bg-white/5 p-12 rounded-[4rem] border border-gray-100 dark:border-white/5 shadow-2xl">
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-primary/10 rounded-[1.5rem]">
                      <History className="w-10 h-10 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-4xl font-black tracking-tight">Personal Discovery Feed</h3>
                      <p className="text-xl text-muted-foreground font-medium">Synchronized with your ShopSphere Intelligence profile.</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="text-xs font-black uppercase tracking-[0.3em] text-primary hover:bg-primary/5 px-10 h-14 rounded-2xl">Reset Session</Button>
                </div>
                <div className="flex gap-12 overflow-x-auto no-scrollbar pb-8">
                  {recentlyViewed.map(id => {
                    const product = MOCK_PRODUCTS.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <Link key={id} href={`/products/${id}`} className="shrink-0 w-52 group">
                        <div className="aspect-square bg-gray-50/50 dark:bg-white/5 rounded-[3.5rem] p-8 mb-6 shadow-inner border border-transparent group-hover:border-primary/30 group-hover:shadow-3xl transition-all duration-700 interactive-glow">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                        <p className="text-[11px] font-black line-clamp-1 uppercase tracking-widest text-gray-500 group-hover:text-primary transition-colors text-center">{product.name}</p>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Catalog Grid */}
            <section id="catalog" className="bg-white dark:bg-white/5 p-16 rounded-[5.5rem] shadow-[0_80px_160px_rgba(0,0,0,0.03)] border border-gray-100 dark:border-white/5">
              <div className="mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10 border-b border-gray-50 dark:border-white/5 pb-14">
                <div className="space-y-4">
                  <h2 className="text-6xl font-black tracking-tighter leading-none">
                    {searchQuery ? `Engine Discovery: "${searchQuery}"` : 'Master Collection 2024'}
                  </h2>
                  <p className="text-muted-foreground text-2xl font-medium max-w-2xl">High-velocity marketplace signals suggest these optimized acquisitions.</p>
                </div>
                <div className="flex gap-8 items-center">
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
                      className="text-[11px] font-black uppercase tracking-[0.4em] text-primary hover:bg-primary/5 px-10 h-14"
                    >
                      Clear Engine Parameters
                    </Button>
                  )}
                  <Badge className="bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-300 border-none px-10 py-4 rounded-3xl text-sm font-black uppercase tracking-[0.2em]">
                    {filteredProducts.length} Premium Results
                  </Badge>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-16">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-10">
                      <Skeleton className="aspect-square w-full rounded-[4rem]" />
                      <div className="space-y-5 px-4">
                        <Skeleton className="h-6 w-full rounded-full" />
                        <Skeleton className="h-6 w-3/4 rounded-full" />
                        <Skeleton className="h-16 w-1/2 rounded-3xl" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-16 animate-in fade-in zoom-in-95 duration-1000">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-60 bg-gray-50/30 dark:bg-white/5 rounded-[7rem] border-2 border-dashed border-gray-200 dark:border-white/10">
                  <div className="w-40 h-40 bg-white dark:bg-white/10 rounded-full flex items-center justify-center mx-auto mb-12 shadow-3xl">
                     <TrendingUp className="w-16 h-16 text-gray-300" />
                  </div>
                  <h3 className="text-5xl font-black tracking-tight mb-8">No results found by intelligence engine</h3>
                  <p className="text-muted-foreground text-2xl mb-16 max-w-xl mx-auto font-medium leading-relaxed opacity-80">Expand your search parameters or explore our global 'Flash Deal' nexus.</p>
                  <Button 
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedBrands([]); setSelectedRating(null); }}
                    className="bg-primary hover:bg-primary/90 text-white font-black py-10 px-24 rounded-[2.5rem] shadow-2xl shadow-primary/40 transition-all hover:scale-105 active:scale-95 text-2xl"
                  >
                    Return to Discovery Center
                  </Button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ComparisonDrawer />

      <footer className="mt-60 bg-[#0f172a] dark:bg-[#020617] text-white pt-48 pb-20 border-t border-white/5">
        <div className="max-w-[1700px] mx-auto px-12">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-32 mb-40">
            <div className="lg:col-span-2 space-y-16">
               <div className="flex items-center gap-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-[2rem] flex items-center justify-center text-[#0f172a] font-black text-5xl shadow-2xl shadow-primary/30">S</div>
                  <span className="font-headline font-black text-6xl tracking-tighter">ShopSphere</span>
               </div>
               <p className="text-gray-400 text-2xl leading-relaxed max-w-lg opacity-80">
                  The world's most intelligent commerce ecosystem, synthesized via GenAI and secure enterprise architecture. Redefining global trade for the modern elite.
               </p>
               <div className="flex gap-8">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all cursor-pointer group hover:scale-110">
                       <Award className="w-8 h-8 text-gray-400 group-hover:text-white" />
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="space-y-12">
              <h4 className="font-black text-[11px] uppercase tracking-[0.5em] text-primary">Ecosystem</h4>
              <ul className="space-y-8 text-lg font-bold text-gray-500">
                <li><Link href="/about" className="hover:text-white transition-colors">Corporate Charter</Link></li>
                <li><Link href="/dashboard/seller" className="hover:text-white transition-colors">Enterprise Launch</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Market Intelligence</li>
                <li className="hover:text-white transition-colors cursor-pointer">Press Nexus</li>
              </ul>
            </div>

            <div className="space-y-12">
              <h4 className="font-black text-[11px] uppercase tracking-[0.5em] text-accent">Governance</h4>
              <ul className="space-y-8 text-lg font-bold text-gray-500">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Charter</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Service Terms</Link></li>
                <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Protocol</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Logistics Policy</Link></li>
              </ul>
            </div>

            <div className="space-y-12">
              <h4 className="font-black text-[11px] uppercase tracking-[0.5em] text-emerald-500">Concierge</h4>
              <ul className="space-y-8 text-lg font-bold text-gray-500">
                <li><Link href="/faq" className="hover:text-white transition-colors">Knowledge Base</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Priority Support</li>
                <li className="hover:text-white transition-colors cursor-pointer">Live Exchange</li>
                <li className="hover:text-white transition-colors cursor-pointer">Region Selector</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-24 flex flex-col md:flex-row items-center justify-between gap-12 text-[10px] text-gray-600 font-black uppercase tracking-[0.6em]">
            <p>© 2024 SHOPSPHERE GLOBAL HOLDINGS, INC. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-20">
               <span className="hover:text-white cursor-pointer transition-colors">SYSTEM: OPERATIONAL</span>
               <span className="hover:text-white cursor-pointer transition-colors">SECURED: AES-256-GCM</span>
               <span className="hover:text-white cursor-pointer transition-colors flex items-center gap-3">
                 PWA ACTIVE <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
               </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}