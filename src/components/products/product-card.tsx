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
      toast({ title: "Already in comparison", description: "This item is already being compared." });
      return;
    }

    if (items.length >= 3) {
      toast({ title: "Comparison full", description: "You can compare up to 3 products at a time." });
      return;
    }

    const newItems = [...items, product];
    localStorage.setItem('nexcart_compare', JSON.stringify(newItems));
    window.dispatchEvent(new Event('compare-updated'));
    toast({ title: "Added to compare", description: `${product.name} added to comparison list.` });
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
    toast({ title: "Added to Cart", description: `${product.name} is now in your bag.` });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} className="w-3.5 h-3.5 fill-[#f08804] text-[#f08804]" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<StarHalf key={i} className="w-3.5 h-3.5 fill-[#f08804] text-[#f08804]" />);
      } else {
        stars.push(<Star key={i} className="w-3.5 h-3.5 text-gray-200" />);
      }
    }
    return stars;
  };

  return (
    <Card className="h-full flex flex-col border-none shadow-none bg-white p-4 group relative overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] rounded-2xl">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        {/* Image Section - High Fidelity */}
        <div className="relative aspect-square mb-5 bg-gray-50/50 rounded-2xl flex items-center justify-center p-6 overflow-hidden">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-4 transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
              data-ai-hint={imageHint}
            />
          )}
          
          {/* Urgency & Status Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1.5">
            {product.onSale && (
              <Badge className="bg-red-600 text-white border-none text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-lg">
                Exclusive Deal
              </Badge>
            )}
            {product.stock < 10 && product.stock > 0 && (
              <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[9px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">
                Only {product.stock} Left
              </Badge>
            )}
          </div>

          {/* Flipkart Style Coin Indicator */}
          {product.coinReward && (
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-md p-2 rounded-xl flex items-center gap-1.5 shadow-sm border border-primary/10 transition-transform group-hover:scale-105">
              <Coins className="w-4 h-4 text-amber-500" />
              <span className="text-[10px] font-bold text-gray-700">+{product.coinReward}</span>
            </div>
          )}

          {/* Quick Actions Hover Overlay */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3">
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-2xl shadow-2xl h-12 w-12 hover:bg-primary hover:text-white transition-all hover:scale-110"
              onClick={addToCompare}
              title="Compare Specifications"
            >
              <Repeat className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-2xl shadow-2xl h-12 w-12 hover:bg-primary hover:text-white transition-all hover:scale-110"
              onClick={addToCart}
              title="Add to Shopping Bag"
            >
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        <CardContent className="p-0 flex flex-col flex-1">
          {/* Brand & Category Breadcrumb */}
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{product.brand}</span>
            <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
              <TrendingUp className="w-3 h-3" /> Trending
            </div>
          </div>

          {/* Title */}
          <h3 className="text-sm font-bold line-clamp-2 mb-2 group-hover:text-primary leading-snug transition-colors">
            {product.name}
          </h3>
          
          {/* Ratings */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-[11px] text-gray-400 font-bold">
              ({product.reviewsCount.toLocaleString()})
            </span>
          </div>

          {/* Pricing - Pro Presentation */}
          <div className="mt-auto space-y-3">
            <div className="flex items-baseline gap-1.5">
              <span className="text-sm font-bold align-top mt-1 text-gray-900">$</span>
              <span className="text-3xl font-black tracking-tighter text-gray-900 leading-none">
                {Math.floor(product.discountPrice || product.price)}
              </span>
              <span className="text-sm font-bold align-top mt-1 text-gray-900">
                .{((product.discountPrice || product.price) % 1).toFixed(2).split('.')[1]}
              </span>
              {product.onSale && (
                <span className="ml-2 text-xs font-bold text-red-600 uppercase tracking-tighter">
                  -{Math.round((1 - (product.discountPrice! / product.price)) * 100)}% Off
                </span>
              )}
            </div>
            
            {/* Meesho Style Share & Earn Indicator */}
            {product.resellCommission && (
              <div className="p-2 bg-emerald-50 rounded-xl border border-emerald-100 flex items-center justify-between group/resell cursor-pointer hover:bg-emerald-100 transition-colors">
                <div className="flex items-center gap-2">
                   <div className="p-1 bg-emerald-600 rounded-lg">
                    <Share2 className="w-3 h-3 text-white" />
                   </div>
                   <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-tight">Share & Earn</span>
                </div>
                <span className="text-[11px] font-black text-emerald-700">${product.resellCommission}</span>
              </div>
            )}
            
            {/* Enterprise Logistics info */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-[9px] py-0.5 px-2 border-blue-200 text-blue-700 bg-blue-50/50 font-bold rounded-lg uppercase tracking-tighter">
                  Sphere Plus
                </Badge>
                <span className="text-[10px] text-emerald-600 font-bold">Free Next-Day</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}