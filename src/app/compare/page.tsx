
"use client";

import { useEffect, useState } from 'react';
import Header from '@/components/layout/header';
import { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Check, X, ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function ComparePage() {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('nexcart_compare');
    if (saved) setItems(JSON.parse(saved));
  }, []);

  const removeItem = (id: string) => {
    const newItems = items.filter(i => i.id !== id);
    setItems(newItems);
    localStorage.setItem('nexcart_compare', JSON.stringify(newItems));
    window.dispatchEvent(new Event('compare-updated'));
  };

  const addToCart = (product: Product) => {
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    if (itemIndex > -1) cart[itemIndex].quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
  };

  const allSpecs = Array.from(new Set(items.flatMap(i => Object.keys(i.specifications))));

  return (
    <div className="min-h-screen bg-background pb-32">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/"><ArrowLeft className="w-4 h-4 mr-2" /> Back to Shopping</Link>
            </Button>
            <h1 className="text-3xl font-headline font-bold">Compare <span className="text-primary">Products</span></h1>
          </div>
          <p className="text-sm text-muted-foreground">{items.length} Products compared</p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-32 bg-secondary/20 rounded-[3rem] border border-dashed border-border/50">
            <h2 className="text-2xl font-bold mb-4">No products to compare</h2>
            <p className="text-muted-foreground mb-8">Add products to your comparison list from the catalog.</p>
            <Button asChild><Link href="/">Go to Marketplace</Link></Button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
            <div className="grid grid-cols-[200px_repeat(auto-fit,minmax(250px,1fr))] divide-x divide-gray-100">
              {/* Labels Column */}
              <div className="bg-gray-50/50 flex flex-col pt-64">
                <div className="h-16 px-6 flex items-center font-bold text-xs uppercase tracking-widest text-gray-500 border-t">Price</div>
                <div className="h-16 px-6 flex items-center font-bold text-xs uppercase tracking-widest text-gray-500 border-t">Rating</div>
                <div className="h-16 px-6 flex items-center font-bold text-xs uppercase tracking-widest text-gray-500 border-t">Availability</div>
                {allSpecs.map(spec => (
                  <div key={spec} className="h-16 px-6 flex items-center font-bold text-xs uppercase tracking-widest text-gray-500 border-t">{spec}</div>
                ))}
              </div>

              {/* Products Columns */}
              {items.map((item) => (
                <div key={item.id} className="flex flex-col group relative">
                  {/* Remove Button */}
                  <button 
                    onClick={() => removeItem(item.id)}
                    className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-red-500 hover:text-white rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Top Product Info */}
                  <div className="p-6 h-64 flex flex-col items-center text-center">
                    <div className="relative w-32 h-32 mb-4">
                      <Image src={item.image} alt={item.name} fill className="object-contain" />
                    </div>
                    <h3 className="text-sm font-bold line-clamp-2 mb-2">{item.name}</h3>
                    <Button onClick={() => addToCart(item)} size="sm" className="bg-[#ffd814] hover:bg-[#f7ca00] text-black w-full rounded-full">
                      <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
                    </Button>
                  </div>

                  {/* Attributes */}
                  <div className="h-16 px-6 flex items-center font-bold text-lg text-[#b12704] border-t">${item.price}</div>
                  <div className="h-16 px-6 flex items-center border-t">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-[#f08804] text-[#f08804]" />
                      <span className="text-sm font-bold">{item.rating}</span>
                      <span className="text-xs text-gray-400">({item.reviewsCount})</span>
                    </div>
                  </div>
                  <div className="h-16 px-6 flex items-center border-t text-sm font-medium text-emerald-700">
                    <Check className="w-4 h-4 mr-2" /> In Stock
                  </div>
                  
                  {allSpecs.map(spec => (
                    <div key={spec} className="h-16 px-6 flex items-center border-t text-sm text-gray-700">
                      {item.specifications[spec] || <span className="text-gray-300">—</span>}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
