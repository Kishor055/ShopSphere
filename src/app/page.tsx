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
  ChevronDown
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
    <div className="min-h-screen bg-[#f1f3f6] pb-20">
      <Header />
      
      <main className="max-w-[1600px] mx-auto">
        {/* Immersive Hero Portal */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative mb-12">
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {[
                  {
                    image: "https://picsum.photos/seed/sph-hero1/1600/700",
                    title: "The Next Generation of Commerce",
                    desc: "Explore high-fidelity electronics with ShopSphere Elite delivery.",
                    hint: "futuristic tech landscape"
                  },
                  {
                    image: "https://picsum.photos/seed/sph-hero2/1600/700",
                    title: "Billion Dollar Wardrobes",
                    desc: "Curated fashion from global flagship stores.",
                    hint: "luxury fashion model"
                  },
                  {
                    image: "https://picsum.photos/seed/sph-hero3/1600/700",
                    title: "Enterprise Smart Living",
                    desc: "Automate your home with AI-driven appliances.",
                    hint: "modern minimalist interior"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[400px] md:h-[650px] w-full group">
                      <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_80%,rgba(0,0,0,0)_100%)] transition-transform duration-[10s] group-hover:scale-105"
                        data-ai-hint={slide.hint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-12 md:px-24">
                        <div className="max-w-2xl space-y-6 animate-in slide-in-from-left-10 duration-1000">
                          <Badge className="bg-primary/20 text-primary border-primary/30 font-bold px-4 py-1 uppercase tracking-[0.3em] backdrop-blur-md">Established 2024</Badge>
                          <h2 className="text-5xl md:text-7xl font-headline font-black text-white leading-tight tracking-tighter">{slide.title}</h2>
                          <p className="text-xl text-gray-200 font-medium max-w-lg">{slide.desc}</p>
                          <Button size="lg" className="h-16 px-10 rounded-2xl bg-white text-black hover:bg-primary hover:text-white transition-all font-black text-lg shadow-2xl shadow-white/10 group/btn">
                             Start Discovering <Zap className="ml-2 w-6 h-6 group-hover/btn:fill-current" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-8 w-14 h-14 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-primary transition-all rounded-2xl" />
              <CarouselNext className="right-8 w-14 h-14 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-primary transition-all rounded-2xl" />
            </Carousel>

            {/* Premium Category Glass Navigation */}
            <div className="relative -mt-24 z-30 px-6 mb-12">
              <div className="bg-white/80 backdrop-blur-2xl border border-white/40 p-10 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.1)] flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
                {CATEGORIES.filter(c => c !== 'All').map(cat => {
                  const Icon = CATEGORY_ICONS[cat] || Sparkles;
                  return (
                    <Link 
                      key={cat} 
                      href={`/?category=${cat}`} 
                      className="flex flex-col items-center gap-4 group min-w-[120px]"
                    >
                      <div className="w-16 h-16 rounded-[2rem] bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:shadow-[0_15px_30px_rgba(37,99,235,0.3)] group-hover:scale-110 transition-all duration-500">
                        <Icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                      </div>
                      <span className="text-[12px] font-black text-gray-500 uppercase tracking-[0.15em] group-hover:text-primary transition-colors">{cat}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Enterprise Quick-Launch Cards */}
            <div className="px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12">
              {[
                { title: 'Nexus Laptops', cat: 'Laptops', color: 'from-blue-500/10 to-indigo-500/5' },
                { title: 'Mobile Flagships', cat: 'Mobiles', color: 'from-accent/10 to-purple-500/5' },
                { title: 'Elite Fashion', cat: 'Fashion', color: 'from-rose-500/10 to-orange-500/5' },
                { title: 'Smart Home', cat: 'Home & Kitchen', color: 'from-emerald-500/10 to-teal-500/5' }
              ].map(section => (
                <Card key={section.title} className={`rounded-[2.5rem] border-none shadow-xl p-8 glass-card overflow-hidden group bg-gradient-to-br ${section.color}`}>
                  <CardHeader className="p-0 mb-8">
                    <CardTitle className="text-2xl font-black tracking-tighter flex items-center gap-3">
                       <Award className="w-6 h-6 text-primary" /> {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2 gap-4">
                      {MOCK_PRODUCTS.filter(p => p.category === section.cat).slice(0, 4).map(prod => (
                        <Link key={prod.id} href={`/products/${prod.id}`} className="group/item">
                          <div className="aspect-square bg-white/50 rounded-2xl flex items-center justify-center p-4 mb-2 group-hover/item:bg-white group-hover/item:scale-105 group-hover/item:shadow-lg transition-all duration-300">
                            <img src={prod.image} alt={prod.name} className="max-h-full object-contain" />
                          </div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 line-clamp-1 group-hover/item:text-primary">{prod.name}</p>
                        </Link>
                      ))}
                    </div>
                    <Button variant="ghost" asChild className="mt-8 w-full rounded-xl font-bold uppercase tracking-widest text-xs group-hover:bg-primary group-hover:text-white transition-all h-12">
                      <Link href={`/?category=${section.cat}`}>Explore Catalog <ChevronDown className="ml-2 w-4 h-4" /></Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="px-6 flex gap-10">
          <FilterSidebar 
            onFilterChange={handleFilterChange}
            selectedBrand={selectedBrands}
            priceRange={priceRange}
            selectedRating={selectedRating}
          />

          <div className="flex-1 space-y-12">
            <AIRecommendations />
            
            {/* Pick Up Where You Left Off */}
            {recentlyViewed.length > 0 && (
              <section className="bg-white/50 backdrop-blur-sm p-8 rounded-[3rem] border border-white/40 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-xl">
                      <History className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-2xl font-black tracking-tight">Your Session History</h3>
                  </div>
                  <Button variant="link" className="text-sm font-bold uppercase tracking-widest text-primary">Clear History</Button>
                </div>
                <div className="flex gap-8 overflow-x-auto no-scrollbar pb-4">
                  {recentlyViewed.map(id => {
                    const product = MOCK_PRODUCTS.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <Link key={id} href={`/products/${id}`} className="shrink-0 w-36 group">
                        <div className="aspect-square bg-white rounded-[2rem] p-4 mb-4 shadow-sm border border-transparent group-hover:border-primary group-hover:shadow-xl transition-all duration-300">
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
            <section id="catalog" className="bg-white p-10 rounded-[3.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.03)] border border-gray-100">
              <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-50 pb-8">
                <div className="space-y-1">
                  <h2 className="text-4xl font-black tracking-tighter">
                    {searchQuery ? `Discovery: "${searchQuery}"` : 'ShopSphere Elite Curation'}
                  </h2>
                  <p className="text-muted-foreground text-sm font-medium">Synthesizing real-time market data to bring you the highest-value items.</p>
                </div>
                <div className="flex gap-4 items-center">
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
                      className="text-xs font-black uppercase tracking-[0.2em] text-primary hover:bg-primary/5"
                    >
                      Reset Engine
                    </Button>
                  )}
                  <Badge className="bg-gray-100 text-gray-500 border-none px-6 py-2 rounded-2xl text-[11px] font-black uppercase tracking-widest">
                    {filteredProducts.length} Premium Results
                  </Badge>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-6">
                      <Skeleton className="aspect-square w-full rounded-[2.5rem]" />
                      <div className="space-y-3">
                        <Skeleton className="h-5 w-full rounded-full" />
                        <Skeleton className="h-5 w-3/4 rounded-full" />
                        <Skeleton className="h-10 w-1/2 rounded-2xl" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10 animate-in fade-in duration-1000">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-40 bg-gray-50/50 rounded-[4rem] border-2 border-dashed border-gray-200">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
                     <TrendingUp className="w-10 h-10 text-gray-300" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight mb-4">No enterprise matches found</h3>
                  <p className="text-muted-foreground mb-12 max-w-md mx-auto font-medium">Our neural search couldn't locate specific items. Consider expanding your filters or exploring our trending hub.</p>
                  <Button 
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedBrands([]); setSelectedRating(null); }}
                    className="bg-primary hover:bg-primary/90 text-white font-black py-6 px-14 rounded-3xl shadow-2xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 text-lg"
                  >
                    Return to Elite Hub
                  </Button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ComparisonDrawer />

      <footer className="mt-32 bg-[#131921] text-white pt-32 pb-16">
        <div className="max-w-[1400px] mx-auto px-8">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
            <div className="lg:col-span-2 space-y-10">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center text-[#131921] font-black text-3xl shadow-2xl shadow-primary/20">S</div>
                  <span className="font-headline font-black text-4xl tracking-tighter">ShopSphere</span>
               </div>
               <p className="text-gray-400 text-lg leading-relaxed max-w-sm">
                  The world's most intelligent commerce ecosystem, empowered by GenAI and secure enterprise architecture. Redefining how the global elite shop.
               </p>
               <div className="flex gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary transition-all cursor-pointer group">
                       <Award className="w-5 h-5 text-gray-400 group-hover:text-white" />
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="space-y-8">
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-primary">Ecosystem</h4>
              <ul className="space-y-5 text-sm font-bold text-gray-500">
                <li><Link href="/about" className="hover:text-white transition-colors">About Corporate</Link></li>
                <li><Link href="/dashboard/seller" className="hover:text-white transition-colors">Launch Brand</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Market Intelligence</li>
                <li className="hover:text-white transition-colors cursor-pointer">Press Nexus</li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-accent">Governance</h4>
              <ul className="space-y-5 text-sm font-bold text-gray-500">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Charter</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Service Terms</Link></li>
                <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Protocol</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Logistics Policy</Link></li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-emerald-500">Concierge</h4>
              <ul className="space-y-5 text-sm font-bold text-gray-500">
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ Center</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer">Elite Support</li>
                <li className="hover:text-white transition-colors cursor-pointer">Live Exchange</li>
                <li className="hover:text-white transition-colors cursor-pointer">Region Selector</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-16 flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] text-gray-600 font-black uppercase tracking-[0.4em]">
            <p>© 2024 SHOPSPHERE GLOBAL HOLDINGS, INC. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-12">
               <span className="hover:text-white cursor-pointer transition-colors">SYSTEM STATUS: OPTIMAL</span>
               <span className="hover:text-white cursor-pointer transition-colors">SECURITY: ENCRYPTED</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
