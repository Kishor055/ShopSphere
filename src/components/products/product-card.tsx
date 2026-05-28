
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Eye, ImageOff, Zap } from 'lucide-react';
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
      title: "Added to Cart",
      description: `${product.name} is now in your shopping bag.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product tech';

  return (
    <Card className="group relative overflow-hidden bg-card border-border/50 hover:border-primary/50 transition-all duration-300">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-secondary/30">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              data-ai-hint={imageHint}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-secondary/50">
              <ImageOff className="w-10 h-10 text-muted-foreground opacity-20" />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            <Button size="icon" variant="secondary" className="rounded-full">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
          <Badge className="absolute top-3 left-3 bg-background/80 backdrop-blur-md text-foreground border-none">
            {product.category}
          </Badge>
          {product.onSale && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground border-none flex gap-1 items-center">
              <Zap className="w-3 h-3" /> SALE
            </Badge>
          )}
        </div>
        
        <CardContent className="p-4">
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-3 h-3 fill-accent text-accent" />
            <span className="text-xs font-medium text-muted-foreground">
              {product.rating} ({product.reviews})
            </span>
          </div>
          <h3 className="font-headline font-bold text-lg mb-1 group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {product.description}
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-foreground">
              ${product.discountPrice || product.price}
            </span>
            {product.onSale && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.price}
              </span>
            )}
          </div>
        </CardContent>
      </Link>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={addToCart}
          className="w-full gap-2 bg-secondary hover:bg-primary group-hover:translate-y-0 translate-y-2 opacity-0 group-hover:opacity-100 transition-all duration-300"
          variant="secondary"
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
