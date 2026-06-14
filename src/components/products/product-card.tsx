"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Star, StarHalf } from 'lucide-react';
import { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'premium product';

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
    <Card className="h-full flex flex-col border-none shadow-none bg-white p-4 group">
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
            
            {/* Prime / Delivery info */}
            <div className="flex items-center gap-1 mt-1">
              <Badge variant="outline" className="text-[10px] py-0 px-1 border-blue-600 text-blue-600 rounded-sm">
                NexCart Plus
              </Badge>
              <span className="text-[11px] text-gray-600">FREE delivery</span>
            </div>
            
            <p className="text-[11px] text-gray-600 font-bold mt-1">
              Ships to New York
            </p>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
