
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

export default function Home() {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  
  // Filter States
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

    // Simulate loading for Skeleton effect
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
        {/* Large Gateway Banner */}
        {!searchQuery && selectedCategory === 'All' && (
          <div className="relative mb-8">
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {[
                  {
                    image: "https://picsum.photos/seed/amazon1/1500/600",
                    hint: "ecommerce technology banner"
                  },
                  {
                    image: "https://picsum.photos/seed/amazon2/1500/600",
                    hint: "holiday shopping deals"
                  },
                  {
                    image: "https://picsum.photos/seed/amazon3/1500/600",
                    hint: "premium headphones audio"
                  }
                ].map((slide, i) => (
                  <CarouselItem key={i}>
                    <div className="relative h-[300px] md:h-[600px] w-full">
                      <img 
                        src={slide.image} 
                        alt="Hero Banner" 
                        className="w-full h-full object-cover [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_60%,rgba(0,0,0,0)_100%)]"
                        data-ai-hint={slide.hint}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-4 bg-transparent border-none text-white hover:bg-transparent" />
              <CarouselNext className="right-4 bg-transparent border-none text-white hover:bg-transparent" />
            </Carousel>

            {/* Overlay Category Cards */}
            <div className="relative md:-mt-64 z-10 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-8">
              {CATEGORIES.filter(c => c !== 'All').slice(0, 4).map(cat => (
                <Card key={cat} className="rounded-none border-none shadow-none p-4">
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-xl font-bold">{cat}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="grid grid-cols-2 gap-4">
                      {MOCK_PRODUCTS.filter(p => p.category === cat).slice(0, 4).map(prod => (
                        <Link key={prod.id} href={`/products/${prod.id}`} className="group">
                          <div className="aspect-square bg-gray-50 flex items-center justify-center p-2 mb-1">
                            <img src={prod.image} alt={prod.name} className="max-h-full object-contain" />
                          </div>
                          <p className="text-[11px] line-clamp-1 text-gray-700">{prod.name}</p>
                        </Link>
                      ))}
                    </div>
                    <Link href={`/?category=${cat}`} className="block mt-6 text-sm text-blue-600 hover:text-[#c45500] hover:underline">
                      Shop now
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="px-4 flex gap-8">
          {/* Professional Sidebar Filter */}
          <FilterSidebar 
            onFilterChange={handleFilterChange}
            selectedBrand={selectedBrands}
            priceRange={priceRange}
            selectedRating={selectedRating}
          />

          <div className="flex-1">
            {/* AI Recommended Section */}
            <AIRecommendations />
            
            {/* Main Catalog */}
            <section id="catalog" className="bg-white p-6 mt-8 rounded-sm">
              <div className="mb-6 flex items-center justify-between border-b pb-2">
                <h2 className="text-2xl font-bold">
                  {searchQuery ? `Results for "${searchQuery}"` : 'Recommended for you'}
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
                      className="text-sm text-blue-600 hover:text-[#c45500] hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                  <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">{filteredProducts.length} Results</span>
                </div>
              </div>

              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="space-y-4">
                      <Skeleton className="aspect-square w-full rounded-md" />
                      <Skeleton className="h-4 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white">
                  <h3 className="text-xl font-bold mb-2">No results matching your filters</h3>
                  <p className="text-sm text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                  <button 
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setSelectedBrands([]); setSelectedRating(null); }}
                    className="bg-primary hover:bg-primary/90 text-sm font-bold py-2 px-6 rounded-md shadow-sm"
                  >
                    Go to NexCart Home
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <ComparisonDrawer />

      {/* Footer Section */}
      <footer className="mt-12 bg-[#232f3e] text-white pt-12 pb-8">
        <div className="max-w-[1000px] mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4 className="font-bold mb-3 text-base">Get to Know Us</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:underline cursor-pointer">Careers</li>
                <li className="hover:underline cursor-pointer">Blog</li>
                <li className="hover:underline cursor-pointer">About NexCart</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-base">Make Money with Us</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:underline cursor-pointer">Sell on NexCart</li>
                <li className="hover:underline cursor-pointer">Become an Affiliate</li>
                <li className="hover:underline cursor-pointer">Advertise Your Products</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-base">NexCart Payment Products</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:underline cursor-pointer">NexCart Business Card</li>
                <li className="hover:underline cursor-pointer">Shop with Points</li>
                <li className="hover:underline cursor-pointer">Reload Your Balance</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-base">Let Us Help You</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:underline cursor-pointer">Your Account</li>
                <li className="hover:underline cursor-pointer">Your Orders</li>
                <li className="hover:underline cursor-pointer">Shipping Rates & Policies</li>
                <li className="hover:underline cursor-pointer">Help</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 flex flex-col items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-[#131921] font-bold text-xl">N</div>
              <span className="font-bold text-xl">NexCart</span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs text-gray-400">
              <span className="hover:underline cursor-pointer">Conditions of Use</span>
              <span className="hover:underline cursor-pointer">Privacy Notice</span>
              <span className="hover:underline cursor-pointer">Your Ads Privacy Choices</span>
            </div>
            <p className="text-xs text-gray-500">© 2024 NexCart.com, Inc. or its affiliates</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
