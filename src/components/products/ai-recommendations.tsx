"use client";

import { useEffect, useState } from 'react';
import { aiProductRecommendation, AiProductRecommendationOutput } from '@/ai/flows/ai-product-recommendation';
import { MOCK_PRODUCTS } from '@/lib/mock-data';
import ProductCard from './product-card';
import { Sparkles, Loader2 } from 'lucide-react';

export default function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<AiProductRecommendationOutput | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecs() {
      try {
        const result = await aiProductRecommendation({
          browsingHistory: [
            { productId: 'prod1', productName: 'Wireless Headphones', category: 'Audio' },
            { productId: 'prod3', productName: 'Mechanical Keyboard', category: 'Computing' }
          ]
        });
        setRecommendations(result);
      } catch (e) {
        console.error("AI Recs failed", e);
      } finally {
        setLoading(false);
      }
    }
    fetchRecs();
  }, []);

  if (loading) {
    return (
      <div className="py-12 flex flex-col items-center justify-center gap-4 text-muted-foreground">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="font-medium animate-pulse">Personalizing your marketplace experience...</p>
      </div>
    );
  }

  if (!recommendations || recommendations.recommendedProducts.length === 0) return null;

  const products = recommendations.recommendedProducts
    .map(rec => MOCK_PRODUCTS.find(p => p.id === rec.productId || p.name.includes(rec.productName)))
    .filter(Boolean);

  return (
    <section className="py-12">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-accent/20 rounded-lg">
          <Sparkles className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-2xl font-headline font-bold">Curated For You</h2>
          <p className="text-muted-foreground text-sm">Smart picks based on your recent activity</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product, idx) => (
          <div key={product!.id} className="relative">
            <ProductCard product={product!} />
            <div className="mt-2 text-xs font-medium text-accent italic px-2">
              " {recommendations.recommendedProducts[idx].reasonForRecommendation} "
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}