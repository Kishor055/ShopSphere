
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
  History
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

    // Recently Viewed Logic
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
    <div className="min-h-screen bg-[#eaeded] pb-20">
      <Header />
      
      <main className="max-w-[1500px] mx-auto">
        {/* Large ShopSphere Banner */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative mb-8">
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {[
                  {
                    image: "https://picsum.photos/seed/sphere1/1500/600",
                    hint: "ecommerce technology banner"
                  },
                  {
                    image: "https://picsum.photos/seed/sphere2/1500/600",
                    hint: "holiday shopping deals"
                  },
                  {
                    image: "https://picsum.photos/seed/sphere3/1500/600",
                    hint: "premium headphones audio"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[300px] md:h-[600px] w-full">
                      <img 
                        src={slide.image} 
                        alt="Hero Banner" 
                        className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_70%,rgba(0,0,0,0)_100%)]"
                        data-ai-hint={slide.hint}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-transparent border-none text-white hover:bg-transparent" />
              <CarouselNext className="right-4 bg-transparent border-none text-white hover:bg-transparent" />
            </Carousel>

            {/* Premium Category Icon Bar */}
            <div className="relative -mt-32 z-20 px-4 mb-8">
              <div className="bg-white/70 backdrop-blur-xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl flex items-center justify-between gap-4 overflow-x-auto no-scrollbar">
                {CATEGORIES.filter(c => c !== 'All').map(cat => {
                  const Icon = CATEGORY_ICONS[cat] || Sparkles;
                  return (
                    <Link 
                      key={cat} 
                      href={`/?category=${cat}`} 
                      className="flex flex-col items-center gap-3 group min-w-[100px]"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shadow-sm">
                        <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                      </div>
                      <span className="text-[11px] font-bold text-gray-700 uppercase tracking-widest">{cat}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* High-End Feature Sections */}
            <div className="px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8">
              {['Laptops', 'Mobiles', 'Fashion', 'Home & Kitchen'].map(cat => (
                <Card key={cat} className="rounded-3xl border-none shadow-xl p-6 glass-card overflow-hidden group">
                  <CardHeader className="p-0 mb-6">
                    <CardTitle className="text-2xl font-bold tracking-tight">{cat}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2 gap-4">
                      {MOCK_PRODUCTS.filter(p => p.category === cat || (cat === 'Mobiles' && p.category === 'Mobiles')).slice(0, 4).map(prod => (
                        <Link key={prod.id} href={`/products/${prod.id}`} className="group/item">
                          <div className="aspect-square bg-gray-50/50 rounded-2xl flex items-center justify-center p-3 mb-2 group-hover/item:scale-105 transition-transform duration-300">
                            <img src={prod.image} alt={prod.name} className="max-h-full object-contain" />
                          </div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 line-clamp-1">{prod.name}</p>
                        </Link>
                      ))}
                    </div>
                    <Link href={`/?category=${cat}`} className="block mt-8 text-sm font-bold text-primary hover:underline">
                      Explore All {cat} ›
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="px-4 flex gap-8">
          <FilterSidebar 
            onFilterChange={handleFilterChange}
            selectedBrand={selectedBrands}
            priceRange={priceRange}
            selectedRating={selectedRating}
          />

          <div className="flex-1">
            <AIRecommendations />
            
            {/* Recently Viewed Bar */}
            {recentlyViewed.length > 0 && (
              <section className="mb-12 bg-white/50 backdrop-blur-sm p-6 rounded-[2rem] border border-white/20">
                <div className="flex items-center gap-2 mb-6">
                  <History className="w-5 h-5 text-primary" />
                  <h3 className="text-xl font-bold">Pick up where you left off</h3>
                </div>
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-2">
                  {recentlyViewed.map(id => {
                    const product = MOCK_PRODUCTS.find(p => p.id === id);
                    if (!product) return null;
                    return (
                      <Link key={id} href={`/products/${id}`} className="shrink-0 w-32 group">
                        <div className="aspect-square bg-white rounded-xl p-2 mb-2 shadow-sm group-hover:shadow-md transition-shadow">
                          <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
                        </div>
                        <p className="text-[10px] font-bold line-clamp-1 uppercase tracking-widest text-muted-foreground">{product.name}</p>
                      </Link>
                    )
                  })}
                </div>
              </section>
            )}

            <section id="catalog" className="bg-white/80 backdrop-blur-sm p-8 mt-8 rounded-[2.5rem] border border-white/20 shadow-xl">
              <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-4">
                <h2 className="text-3xl font-bold tracking-tight">
                  {searchQuery ? `Results for "${searchQuery}"` : 'Curated for ShopSphere Elite'}
                </h2>
                <div className="flex gap-4 items-center">
                  {(selectedCategory !== 'All' || searchQuery || selectedBrands.length > 0 || selectedRating !== null) && (
                    <button 
                      onClick={() => {
                        setSelectedCategory('All');
                        setSearchQuery('');
                        setSelectedBrands([]);
                        setSelectedRating(null);
                        setPriceRange([0, 2500]);
                      }} 
                      className="text-sm font-bold text-primary hover:underline"
                    >
                      Reset Discovery
                    </button>
                  )}
                  <Badge variant="secondary" className="px-4 py-1 rounded-full text-xs font-bold">{filteredProducts.length} Premium Picks</Badge>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="aspect-square w-full rounded-[2rem]" />
                      <Skeleton className="h-4 w-3/4 rounded-full" />
                      <Skeleton className="h-4 w-1/2 rounded-full" />
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-32 bg-secondary/10 rounded-[3rem] border border-dashed border-gray-200">
                  <h3 className="text-2xl font-bold mb-3">No matches in our vault</h3>
                  <p className="text-muted-foreground mb-10 max-w-sm mx-auto">Try broadening your search or resetting the filters to explore our full enterprise catalog.</p>
                  <button 
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedBrands([]); setSelectedRating(null); }}
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-10 rounded-2xl shadow-xl shadow-primary/20 transition-all active:scale-95"
                  >
                    Return to ShopSphere Home
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ComparisonDrawer />

      <footer className="mt-20 bg-[#131921] text-white pt-20 pb-12">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-primary tracking-widest uppercase">Ecosystem</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/about" className="hover:text-white transition-colors">About ShopSphere</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Careers</li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Investor Relations</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-primary tracking-widest uppercase">Business</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/dashboard/seller" className="hover:text-white transition-colors">Sell on ShopSphere</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Affiliate Program</li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Fulfillment by Sphere</li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-primary tracking-widest uppercase">Policies</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
                <li><Link href="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-primary tracking-widest uppercase">Support</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ Center</Link></li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Live Chat</li>
                <li className="hover:text-white transition-colors cursor-pointer text-xs font-bold uppercase tracking-widest">Contact Us</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-12 flex flex-col items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center text-[#131921] font-bold text-2xl shadow-xl">S</div>
              <span className="font-headline font-bold text-3xl tracking-tighter">ShopSphere</span>
            </div>
            <p className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.3em]">© 2024 ShopSphere Global Holdings, Inc.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
