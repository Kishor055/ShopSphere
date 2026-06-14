"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Eye, ImageOff, Zap, ArrowUpRight } from 'lucide-react';
import { Product } from '@/lib/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toast } = useToast();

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
      title: "Inventory Allocated",
      description: `${product.name} is now reserved in your bag.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'premium product';

  return (
    <Card className="group relative overflow-hidden bg-white/5 border-white/5 hover:border-primary/50 transition-all duration-700 rounded-[2.5rem] backdrop-blur-sm">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-background/50 m-2 rounded-[2rem]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              data-ai-hint={imageHint}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <ImageOff className="w-12 h-12 text-muted-foreground opacity-10" />
            </div>
          )}
          
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4">
            <Button size="icon" variant="secondary" className="rounded-full w-14 h-14 scale-75 group-hover:scale-100 transition-transform duration-500">
              <Eye className="w-6 h-6" />
            </Button>
            <Button size="icon" variant="primary" className="rounded-full w-14 h-14 scale-75 group-hover:scale-100 transition-transform duration-500 delay-75" onClick={addToCart}>
              <ShoppingCart className="w-6 h-6" />
            </Button>
          </div>

          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <Badge className="bg-background/80 backdrop-blur-md text-foreground border-none px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              {product.category}
            </Badge>
            {product.onSale && (
              <Badge className="bg-accent text-white border-none flex gap-1 items-center px-3 py-1 rounded-full text-[10px] font-bold shadow-lg">
                <Zap className="w-3 h-3" /> FLASH SALE
              </Badge>
            )}
          </div>
          
          <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
             <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-2xl">
                <ArrowUpRight className="w-5 h-5 text-white" />
             </div>
          </div>
        </div>
        
        <CardContent className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-white/10'}`} 
                />
              ))}
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
              {product.rating} / {product.reviewsCount} verified
            </span>
          </div>
          <h3 className="font-headline font-bold text-xl mb-2 group-hover:text-primary transition-colors line-clamp-1 tracking-tight">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-6 leading-relaxed opacity-60 group-hover:opacity-100 transition-opacity">
            {product.description}
          </p>
          <div className="flex items-end gap-3">
            <span className="text-3xl font-headline font-bold text-white tracking-tighter">
              ${product.discountPrice || product.price}
            </span>
            {product.onSale && (
              <span className="text-sm text-muted-foreground line-through mb-1 opacity-50">
                ${product.price}
              </span>
            )}
          </div>
        </CardContent>
      </Link>
      
      <CardFooter className="p-6 pt-0">
        <Button 
          onClick={addToCart}
          className="w-full h-12 gap-3 bg-white/5 hover:bg-primary text-white border-white/10 rounded-2xl group-hover:translate-y-0 translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-500 font-bold"
        >
          <ShoppingCart className="w-5 h-5" />
          Secure Cart
        </Button>
      </CardFooter>
    </Card>
  );
}