
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, StarHalf, Repeat, ShoppingCart, Coins, Share2 } from 'lucide-react';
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
        stars.push(<Star key={i} className="w-4 h-4 fill-[#f08804] text-[#f08804]" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<StarHalf key={i} className="w-4 h-4 fill-[#f08804] text-[#f08804]" />);
      } else {
        stars.push(<Star key={i} className="w-4 h-4 text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <Card className="h-full flex flex-col border-none shadow-none bg-white p-4 group relative">
      <Link href={`/products/${product.id}`} className="flex flex-col h-full">
        {/* Image Section */}
        <div className="relative aspect-square mb-4 bg-gray-50 flex items-center justify-center p-4">
          {product.image && (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-contain p-2 transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={imageHint}
            />
          )}
          {product.onSale && (
            <Badge className="absolute top-0 left-0 bg-red-600 text-white border-none text-[10px] font-bold px-2 py-1 rounded-sm">
              Limited time deal
            </Badge>
          )}

          {/* Flipkart Style Coin Indicator */}
          {product.coinReward && (
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
              <Coins className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold">+{product.coinReward}</span>
            </div>
          )}

          {/* Quick Actions Hover Overlay */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full shadow-lg h-10 w-10 hover:bg-primary hover:text-[#131921]"
              onClick={addToCompare}
              title="Compare"
            >
              <Repeat className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              variant="secondary" 
              className="rounded-full shadow-lg h-10 w-10 hover:bg-primary hover:text-[#131921]"
              onClick={addToCart}
              title="Add to Cart"
            >
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </div>
        </div>
        
        <CardContent className="p-0 flex flex-col flex-1">
          {/* Title */}
          <h3 className="text-sm font-medium line-clamp-3 mb-1 group-hover:text-[#c45500] leading-tight">
            {product.name}
          </h3>
          
          {/* Ratings */}
          <div className="flex items-center gap-1 mb-1">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-xs text-blue-600 hover:text-[#c45500] hover:underline ml-1">
              {product.reviewsCount.toLocaleString()}
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-auto">
            <div className="flex items-baseline gap-1">
              <span className="text-xs font-medium align-top mt-1">$</span>
              <span className="text-2xl font-bold leading-none">
                {Math.floor(product.discountPrice || product.price)}
              </span>
              <span className="text-xs font-medium align-top mt-1">
                {((product.discountPrice || product.price) % 1).toFixed(2).split('.')[1]}
              </span>
            </div>
            {product.onSale && (
              <p className="text-xs text-gray-500">
                List: <span className="line-through">${product.price.toFixed(2)}</span>
              </p>
            )}
            
            {/* Meesho Style Share & Earn Indicator */}
            {product.resellCommission && (
              <div className="mt-2 p-1.5 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center justify-between">
                <div className="flex items-center gap-1">
                   <Share2 className="w-3 h-3 text-emerald-600" />
                   <span className="text-[10px] font-bold text-emerald-700">Resell & Earn</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700">${product.resellCommission}</span>
              </div>
            )}
            
            {/* Prime / Delivery info */}
            <div className="flex items-center gap-1 mt-1">
              <Badge variant="outline" className="text-[10px] py-0 px-1 border-blue-600 text-blue-600 rounded-sm">
                NexCart Plus
              </Badge>
              <span className="text-[11px] text-gray-600">FREE delivery</span>
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
