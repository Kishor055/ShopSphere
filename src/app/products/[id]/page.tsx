
"use client";

import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Truck, ShoppingCart, ArrowLeft, ImageOff, Heart, Share2, Check, Sparkles, Loader2, Info, MapPin, ShieldCheck, Coins, Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { analyzeReviews, ReviewAnalysisOutput } from '@/ai/flows/ai-review-analyzer';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  
  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ReviewAnalysisOutput | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (product) {
      const saved = localStorage.getItem('charthub_wishlist');
      const wishlist = saved ? JSON.parse(saved) : [];
      setIsInWishlist(wishlist.some((i: any) => i.id === product.id));

      async function fetchData() {
        aiProductDescriptionGeneration({
          productName: product!.name,
          category: product!.category,
          brand: product!.brand,
          keyFeatures: product!.features,
          targetAudience: 'Enterprise consumers',
          keywords: ['premium', 'innovative', 'efficient']
        }).then(res => setEnhancedDesc(res.description));

        if (reviews.length > 0) {
          setAnalyzing(true);
          analyzeReviews({
            productName: product!.name,
            reviews: reviews.map(r => ({ rating: r.rating, comment: r.comment }))
          }).then(res => {
            setAnalysis(res);
            setAnalyzing(false);
          });
        }
      }
      fetchData();
    }
  }, [id, product]);

  if (!product) return <div className="p-20 text-center">Product offline.</div>;

  const addToCart = () => {
    const existing = localStorage.getItem('charthub_cart');
    const cart = existing ? JSON.parse(existing) : [];
    const itemIndex = cart.findIndex((i: any) => i.id === product.id);
    if (itemIndex > -1) cart[itemIndex].quantity += 1;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem('charthub_cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Added to Cart", description: `${product.name} is now in your bag.` });
  };

  const buyNow = () => {
    addToCart();
    router.push('/checkout');
  };

  const toggleWishlist = () => {
    const existing = localStorage.getItem('charthub_wishlist');
    let wishlist = existing ? JSON.parse(existing) : [];
    if (isInWishlist) {
      wishlist = wishlist.filter((i: any) => i.id !== product.id);
      setIsInWishlist(false);
    } else {
      wishlist.push(product);
      setIsInWishlist(true);
    }
    localStorage.setItem('charthub_wishlist', JSON.stringify(wishlist));
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const handleShareToEarn = () => {
    toast({
      title: "Shared Successfully!",
      description: `Referral link for ${product.name} copied to clipboard. Earn $${product.resellCommission || 5} when a friend buys.`,
    });
  };

  const imageHint = PlaceHolderImages.find(img => img.id === product.id)?.imageHint || 'product enterprise';

  return (
    <div className="min-h-screen bg-white pb-32">
      <Header />
      
      <main className="max-w-[1500px] mx-auto px-4 py-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
          <Link href={`/?category=${product.category}`} className="hover:underline">{product.category}</Link>
          <span>›</span>
          <span className="font-bold text-gray-800">{product.brand}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="relative aspect-square border rounded-md overflow-hidden bg-white mb-4 group">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-8 transition-transform duration-500 group-hover:scale-110"
                    priority
                    data-ai-hint={imageHint}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                    <ImageOff className="w-16 h-16 text-gray-300" />
                  </div>
                )}
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={toggleWishlist}
                  className={`absolute top-4 right-4 rounded-full shadow-sm z-10 ${isInWishlist ? 'text-red-500 bg-red-50' : 'bg-white'}`}
                >
                  <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                </Button>
              </div>
              
              {/* Meesho Style Social Sharing */}
              <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-sm text-emerald-800 flex items-center gap-2">
                    <Share2 className="w-4 h-4" /> Share & Earn
                  </h4>
                  <p className="text-[10px] text-emerald-600">Earn up to ${product.resellCommission || 10} for every referral purchase.</p>
                </div>
                <Button onClick={handleShareToEarn} className="bg-emerald-600 hover:bg-emerald-700 h-9 rounded-full px-4 text-xs font-bold gap-2">
                   Copy Link
                </Button>
              </div>
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-4">
            <h1 className="text-2xl font-medium text-gray-900 mb-1 leading-tight">{product.name}</h1>
            <Link href={`/?q=${product.brand}`} className="text-sm text-[#007185] hover:text-[#c45500] hover:underline mb-2 block">
              Visit the {product.brand} Store
            </Link>
            
            <div className="flex items-center gap-1 mb-4 border-b pb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-[#f08804] text-[#f08804]' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="text-sm text-[#007185] ml-2">{product.reviewsCount.toLocaleString()} ratings</span>
            </div>

            {/* Loyalty Points Section - Flipkart Style */}
            {product.coinReward && (
              <div className="mb-6 flex items-center gap-3 p-3 bg-amber-50 rounded-xl border border-amber-200">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white shadow-sm">
                  <Coins className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-amber-800">NexCoins Benefit</p>
                  <p className="text-[10px] text-amber-600">Earn <b>{product.coinReward} NexCoins</b> on this purchase. 10 Coins = $1 discount.</p>
                </div>
              </div>
            )}

            <div className="space-y-4 mb-6">
              <div className="flex items-baseline gap-2">
                {product.onSale && (
                  <span className="text-2xl text-red-600 font-light">-{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%</span>
                )}
                <div className="flex items-start">
                  <span className="text-sm mt-1">$</span>
                  <span className="text-3xl font-medium">{(product.discountPrice || product.price).toFixed(0)}</span>
                  <span className="text-sm mt-1">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                </div>
              </div>
              {product.onSale && (
                <p className="text-sm text-gray-500">List Price: <span className="line-through">${product.price.toFixed(2)}</span></p>
              )}
            </div>

            <div className="bg-blue-50/50 p-4 rounded-md border border-blue-100 mb-6 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">AI Insights</p>
                <p className="text-sm italic text-blue-900">
                  {enhancedDesc || "Scanning product features for premium insights..."}
                </p>
              </div>
            </div>

            <Separator className="mb-6" />

            <div className="space-y-4 mb-8">
              <h3 className="font-bold text-base">Key Features</h3>
              <ul className="space-y-2 list-disc pl-5">
                {product.features.map(feat => (
                  <li key={feat} className="text-sm text-gray-800">{feat}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Buy Box Column */}
          <div className="lg:col-span-3">
            <Card className="rounded-xl border border-gray-200 shadow-none sticky top-24">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-start">
                   <span className="text-sm mt-1">$</span>
                   <span className="text-2xl font-medium">{(product.discountPrice || product.price).toFixed(0)}</span>
                   <span className="text-sm mt-1">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                </div>

                {/* Flash Sale Countdown UI */}
                {product.onSale && (
                  <div className="flex items-center gap-2 text-xs font-bold text-red-600 bg-red-50 p-2 rounded-lg">
                    <Zap className="w-4 h-4 animate-bounce" /> Deal ends in: 04:22:18
                  </div>
                )}

                <p className="text-sm text-gray-800">
                  <span className="text-[#007185] hover:underline cursor-pointer">FREE delivery</span> <b>Tomorrow</b>. Order within <span className="text-emerald-700">12 hrs 14 mins</span>
                </p>

                <div className="flex items-center gap-2 text-sm text-[#007185]">
                  <MapPin className="w-4 h-4 text-gray-500" /> Deliver to New York 10001
                </div>

                <div className={`text-lg font-bold ${product.stock < 20 ? 'text-red-600' : 'text-emerald-700'}`}>
                  {product.stock > 0 ? `In Stock` : 'Out of Stock'}
                </div>

                <div className="space-y-2 pt-2">
                  <Button onClick={addToCart} className="w-full bg-[#ffd814] hover:bg-[#f7ca00] text-black border-none rounded-full h-9 shadow-sm font-bold">
                    Add to Cart
                  </Button>
                  <Button onClick={buyNow} className="w-full bg-[#ffa41c] hover:bg-[#fa8900] text-black border-none rounded-full h-9 shadow-sm font-bold">
                    Buy Now
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-y-1 text-xs text-gray-500 pt-4">
                  <span>Ships from</span>
                  <span className="text-gray-900">{product.shipsFrom || 'NexCart'}</span>
                  <span>Sold by</span>
                  <span className="text-[#007185] hover:underline cursor-pointer">{product.soldBy || 'NexCart'}</span>
                  <span>Returns</span>
                  <span className="text-[#007185] hover:underline cursor-pointer">30-day return policy</span>
                </div>

                <Separator />

                <Button variant="ghost" onClick={toggleWishlist} className="w-full justify-start text-xs text-[#007185] p-0 h-auto hover:bg-transparent hover:underline">
                  Add to List
                </Button>
              </CardContent>
            </Card>

            <div className="mt-4 p-4 border rounded-xl flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-gray-400" />
              <div className="text-xs">
                <p className="font-bold">Secure transaction</p>
                <p className="text-gray-500">Your privacy is our priority.</p>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-12" />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Reviews Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex">
                 {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-[#f08804] text-[#f08804]' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="font-bold text-lg">{product.rating} out of 5</span>
            </div>
            <p className="text-sm text-gray-500 mb-6">{product.reviewsCount.toLocaleString()} global ratings</p>
            
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-2 text-sm text-[#007185]">
                  <span className="w-10 hover:underline cursor-pointer">{star} star</span>
                  <div className="flex-1 bg-gray-100 rounded-sm h-5 overflow-hidden border">
                    <div 
                      className="bg-[#f08804] h-full" 
                      style={{ width: star === 5 ? '80%' : star === 4 ? '15%' : '2%' }}
                    />
                  </div>
                  <span className="w-8 text-gray-500">{star === 5 ? '80%' : star === 4 ? '15%' : '2%'}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis and Details */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="insights" className="w-full">
              <TabsList className="bg-transparent border-b rounded-none h-12 w-full justify-start gap-8 mb-8">
                <TabsTrigger value="insights" className="data-[state=active]:border-b-2 data-[state=active]:border-[#e47911] data-[state=active]:text-gray-900 rounded-none px-0 text-base font-bold transition-all">
                  AI Insights
                </TabsTrigger>
                <TabsTrigger value="specs" className="data-[state=active]:border-b-2 data-[state=active]:border-[#e47911] data-[state=active]:text-gray-900 rounded-none px-0 text-base font-bold transition-all">
                  Technical Details
                </TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:border-b-2 data-[state=active]:border-[#e47911] data-[state=active]:text-gray-900 rounded-none px-0 text-base font-bold transition-all">
                  Top Reviews
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="insights">
                {analyzing ? (
                  <div className="flex flex-col items-center py-12 gap-3 text-gray-400">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                    <p className="text-xs font-bold uppercase tracking-widest">Synthesizing customer feedback...</p>
                  </div>
                ) : analysis ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                      <div>
                        <h4 className="font-bold text-lg mb-2">Overall Sentiment</h4>
                        <p className="text-gray-700 leading-relaxed italic border-l-4 border-blue-200 pl-4">"{analysis.summary}"</p>
                      </div>
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <h5 className="text-emerald-700 font-bold text-sm mb-3">Top Positives</h5>
                          <ul className="space-y-2">
                            {analysis.positiveInsights.map((insight, i) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                                <Check className="w-3 h-3 text-emerald-500 mt-0.5" /> {insight}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h5 className="text-amber-700 font-bold text-sm mb-3">Room for Improvement</h5>
                          <ul className="space-y-2">
                            {analysis.negativeInsights.map((insight, i) => (
                              <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5" /> {insight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl border text-center flex flex-col items-center justify-center">
                      <div className="relative mb-4">
                        <svg className="w-24 h-24 transform -rotate-90">
                          <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-gray-200" />
                          <circle cx="48" cy="48" r="44" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-[#f08804]" strokeDasharray="276" strokeDashoffset={276 - (276 * analysis.recommendationScore / 100)} />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center text-2xl font-bold">{analysis.recommendationScore}</div>
                      </div>
                      <h4 className="font-bold text-base mb-1">NexScore™</h4>
                      <p className="text-[10px] text-gray-500">Based on AI analysis of verified purchases.</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-400 italic">No AI insights available for this item yet.</div>
                )}
              </TabsContent>
              
              <TabsContent value="specs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex border-b border-gray-100 pb-2">
                      <span className="flex-1 text-sm font-bold text-gray-700">{key}</span>
                      <span className="flex-[2] text-sm text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="reviews">
                <div className="space-y-10">
                  {reviews.map(review => (
                    <div key={review.id} className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs text-gray-600">
                          {review.userName.charAt(0)}
                        </div>
                        <span className="text-sm font-medium">{review.userName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex">
                           {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'fill-[#f08804] text-[#f08804]' : 'text-gray-300'}`} />
                          ))}
                        </div>
                        <span className="text-xs font-bold">Verified Purchase</span>
                      </div>
                      <p className="text-xs text-gray-500">Reviewed in the United States on {new Date(review.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                      <p className="text-sm text-gray-800 leading-relaxed">{review.comment}</p>
                      <div className="flex items-center gap-4 pt-2">
                        <Button variant="outline" className="h-7 text-[10px] rounded-full border-gray-300">Helpful</Button>
                        <span className="text-[10px] text-gray-500 border-l pl-4 cursor-pointer hover:underline">Report</span>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
