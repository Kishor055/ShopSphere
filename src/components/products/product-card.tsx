"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Eye, ImageOff, Zap, ArrowUpRight, Heart } from 'lucide-react';
import { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const addToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    
    if (itemIndex > -1) {
      cart[itemIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    
    toast({
      title: "Bag Updated",
      description: `${product.name} added to your bag.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'premium product';

  return (
    <Card 
      className="group relative overflow-hidden bg-card border border-border/50 hover:shadow-2xl hover:border-primary/30 transition-all duration-500 rounded-[2rem]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-secondary/30 m-2 rounded-[1.5rem]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              data-ai-hint={imageHint}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageOff className="w-8 h-8 text-muted-foreground/30" />
            </div>
          )}
          
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {product.onSale && (
              <Badge className="bg-primary text-white border-none text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg">
                <Zap className="w-3 h-3 fill-current" /> SALE
              </Badge>
            )}
          </div>

          <Button 
            variant="secondary" 
            size="icon" 
            className="absolute top-4 right-4 rounded-full w-9 h-9 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 hover:bg-primary hover:text-white"
            onClick={(e) => { e.preventDefault(); toast({ title: "Saved", description: "Added to your wishlist." }); }}
          >
            <Heart className="w-4 h-4" />
          </Button>

          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
             <Button variant="secondary" className="rounded-xl h-10 px-4 font-bold text-xs gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <Eye className="w-4 h-4" /> Quick View
             </Button>
          </div>
        </div>
        
        <CardContent className="p-6 pt-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{product.brand}</span>
            <div className="flex items-center gap-0.5 text-amber-500">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-[10px] font-bold text-muted-foreground ml-1">{product.rating}</span>
            </div>
          </div>
          
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1 leading-tight">
            {product.name}
          </h3>
          
          <div className="flex items-baseline gap-2 mt-4">
            <span className="text-2xl font-bold tracking-tight">
              ${product.discountPrice || product.price}
            </span>
            {product.onSale && (
              <span className="text-sm text-muted-foreground line-through decoration-1">
                ${product.price}
              </span>
            )}
          </div>
          
          <Button 
            onClick={addToCart}
            className="w-full mt-6 h-11 rounded-xl bg-secondary text-foreground hover:bg-primary hover:text-white transition-all duration-300 font-bold text-sm gap-2"
          >
            <ShoppingCart className="w-4 h-4" /> Add to Bag
          </Button>
        </CardContent>
      </Link>
    </Card>
  );
}