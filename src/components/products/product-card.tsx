"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, StarHalf, Repeat, ShoppingCart, Coins, Share2, TrendingUp } from 'lucide-react';
import { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'premium product';

  const addToCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    const saved = localStorage.getItem('nexcart_compare');
    const items: Product[] = saved ? JSON.parse(saved) : [];
    
    if (items.some(i => i.id === product.id)) {
      toast({ title: "Resource Conflict", description: "This SKU is already in the comparison array." });
      return;
    }

    if (items.length >= 3) {
      toast({ title: "Comparison Capacity", description: "You have reached the 3-item limit for standard comparison." });
      return;
    }

    const newItems = [...items, product];
    localStorage.setItem('nexcart_compare', JSON.stringify(newItems));
    window.dispatchEvent(new Event('compare-updated'));
    toast({ title: "SKU Synced", description: `${product.name} indexed for comparison.` });
  };

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    if (itemIndex > -1) cart[itemIndex].quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Inventory Allotted", description: `${product.name} reserved in your shopping bag.` });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<StarHalf key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-gray-200" />);
      }
    }
    return stars;
  };

  return (
    <Card className="h-full flex flex-col border-none shadow-none bg-white dark:bg-white/5 p-5 group relative overflow-hidden transition-all duration-700 hover:shadow-[0_40px_100px_rgba(0,0,0,0.08)] rounded-[2.5rem] interactive-glow">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        {/* Image Section - Enterprise Presentation */}
        <div className="relative aspect-square mb-6 bg-gray-50/50 dark:bg-white/5 rounded-[2rem] flex items-center justify-center p-8 overflow-hidden">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-6 transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1"
              data-ai-hint={imageHint}
            />
          )}
          
          {/* Status Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {product.onSale && (
              <Badge className="bg-red-600 text-white border-none text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest shadow-2xl shadow-red-500/30">
                Flash Deal
              </Badge>
            )}
            {product.stock < 10 && product.stock > 0 && (
              <Badge className="bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 border-none text-[10px] font-black px-4 py-1.5 rounded-xl uppercase tracking-widest">
                {product.stock} Units Left
              </Badge>
            )}
          </div>

          {/* Reward Points */}
          {product.coinReward && (
            <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-3xl p-2.5 rounded-2xl flex items-center gap-2 shadow-xl border border-primary/10 transition-transform group-hover:scale-110">
              <Coins className="w-5 h-5 text-amber-500" />
              <span className="text-[11px] font-black text-gray-800 dark:text-white">+{product.coinReward}</span>
            </div>
          )}

          {/* Quick Action Overlays */}
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-2xl shadow-3xl h-14 w-14 hover:bg-primary hover:text-white transition-all hover:scale-110 border-none bg-white/90 backdrop-blur-3xl"
              onClick={addToCompare}
            >
              <Repeat className="w-6 h-6" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-2xl shadow-3xl h-14 w-14 hover:bg-primary hover:text-white transition-all hover:scale-110 border-none bg-white/90 backdrop-blur-3xl"
              onClick={addToCart}
            >
              <ShoppingCart className="w-6 h-6" />
            </Button>
          </div>
        </div>
        
        <CardContent className="p-0 flex flex-col flex-1">
          {/* Brand Header */}
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[11px] font-black text-primary uppercase tracking-[0.3em]">{product.brand}</span>
            <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-bold uppercase tracking-widest">
              <TrendingUp className="w-3.5 h-3.5" /> High Demand
            </div>
          </div>

          {/* Title */}
          <h3 className="text-base font-black line-clamp-2 mb-3 group-hover:text-primary leading-tight transition-colors px-1 h-10 overflow-hidden">
            {product.name}
          </h3>
          
          {/* Verified Feed Stats */}
          <div className="flex items-center gap-3 mb-6 px-1">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-[11px] text-gray-400 font-black uppercase tracking-tighter">
              ({product.reviewsCount.toLocaleString()} Audits)
            </span>
          </div>

          {/* Transaction Block */}
          <div className="mt-auto space-y-4 px-1">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-black align-top mt-1 text-gray-900 dark:text-white">$</span>
              <span className="text-4xl font-black tracking-tighter text-gray-900 dark:text-white leading-none">
                {Math.floor(product.discountPrice || product.price)}
              </span>
              <span className="text-lg font-black align-top mt-1 text-gray-900 dark:text-white">
                .{((product.discountPrice || product.price) % 1).toFixed(2).split('.')[1]}
              </span>
              {product.onSale && (
                <span className="ml-2 text-[10px] font-black text-red-600 uppercase tracking-widest bg-red-50 dark:bg-red-500/10 px-2 py-0.5 rounded-lg">
                  -{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%
                </span>
              )}
            </div>
            
            {/* Social Commerce Hook */}
            {product.resellCommission && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-500/5 rounded-2xl border border-emerald-100 dark:border-emerald-500/10 flex items-center justify-between group/resell cursor-pointer hover:bg-emerald-100 transition-all duration-300">
                <div className="flex items-center gap-2.5">
                   <div className="p-1.5 bg-emerald-600 rounded-lg shadow-lg shadow-emerald-500/20">
                    <Share2 className="w-3.5 h-3.5 text-white" />
                   </div>
                   <span className="text-[10px] font-black text-emerald-800 dark:text-emerald-400 uppercase tracking-widest">Resell Commission</span>
                </div>
                <span className="text-sm font-black text-emerald-700 dark:text-emerald-500">${product.resellCommission}</span>
              </div>
            )}
            
            {/* Logistics Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-50 dark:border-white/5">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="text-[9px] py-1 px-3 border-primary/20 text-primary bg-primary/5 font-black rounded-lg uppercase tracking-[0.2em]">
                  Sphere Plus
                </Badge>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-black uppercase tracking-widest">Free Express</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}