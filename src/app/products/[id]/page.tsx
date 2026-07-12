
"use client";

import { useParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/header';
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '@/lib/mock-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, Truck, ShoppingCart, Heart, Share2, Check, Sparkles, Loader2, Info, MapPin, ShieldCheck, Coins, Zap, Users, Timer, TrendingUp, Play, ArrowRight, Minus, Plus } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState, useMemo } from 'react';
import { aiProductDescriptionGeneration } from '@/ai/flows/ai-product-description-generation';
import { analyzeReviews, ReviewAnalysisOutput } from '@/ai/flows/ai-review-analyzer';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from '@/components/ui/card';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { useUser, useFirestore } from '@/firebase';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const reviews = MOCK_REVIEWS.filter(r => r.productId === id);
  
  const { user } = useUser();
  const { firestore } = useFirestore();
  const { toast } = useToast();

  const [enhancedDesc, setEnhancedDesc] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ReviewAnalysisOutput | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [viewers, setViewers] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const images = useMemo(() => {
    if (!product) return [];
    const base = product.images?.length ? product.images : [product.image];
    return base;
  }, [product]);

  useEffect(() => {
    if (product) {
      setViewers(Math.floor(Math.random() * 50) + 12);
      
      // Initialize variants
      if (product.variants?.colors?.length) setSelectedColor(product.variants.colors[0]);
      if (product.variants?.sizes?.length) setSelectedSize(product.variants.sizes[0]);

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

      const interval = setInterval(() => {
        setViewers(prev => Math.max(5, prev + (Math.random() > 0.5 ? 1 : -1)));
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [id, product]);

  const addToCart = async () => {
    if (!product) return;
    
    // Persistent Cart in Firestore if logged in
    if (user && firestore) {
      const cartRef = doc(firestore, 'carts', user.uid);
      const cartDoc = await getDoc(cartRef);
      let items = cartDoc.exists() ? cartDoc.data().items : [];
      
      const itemIndex = items.findIndex((i: any) => i.id === product.id && i.selectedColor === selectedColor && i.selectedSize === selectedSize);
      
      if (itemIndex > -1) {
        items[itemIndex].quantity += quantity;
      } else {
        items.push({ 
          ...product, 
          quantity, 
          selectedColor, 
          selectedSize,
          image: images[0] // Ensure an image is present
        });
      }
      
      await setDoc(cartRef, { items, updatedAt: new Date().toISOString() }, { merge: true });
    } else {
      // Fallback to localStorage for guest
      const existing = localStorage.getItem('charthub_cart');
      const cart = existing ? JSON.parse(existing) : [];
      const itemIndex = cart.findIndex((i: any) => i.id === product.id);
      if (itemIndex > -1) cart[itemIndex].quantity += quantity;
      else cart.push({ ...product, quantity, selectedColor, selectedSize });
      localStorage.setItem('charthub_cart', JSON.stringify(cart));
    }
    
    window.dispatchEvent(new Event('cart-updated'));
    toast({ title: "Added to Cart", description: `${product.name} is now in your bag.` });
  };

  const buyNow = () => {
    addToCart();
    router.push('/checkout');
  };

  const toggleWishlist = async () => {
    if (!product) return;
    setIsInWishlist(!isInWishlist);
    
    if (user && firestore) {
      const wishlistRef = doc(firestore, 'wishlists', user.uid);
      const wishlistDoc = await getDoc(wishlistRef);
      let productIds = wishlistDoc.exists() ? wishlistDoc.data().productIds : [];
      
      if (isInWishlist) {
        productIds = productIds.filter((pid: string) => pid !== product.id);
      } else {
        if (!productIds.includes(product.id)) productIds.push(product.id);
      }
      
      await setDoc(wishlistRef, { productIds }, { merge: true });
    }
    
    toast({ 
      title: isInWishlist ? "Removed from Wishlist" : "Saved to Wishlist", 
      description: `${product.name} has been ${isInWishlist ? 'removed from' : 'added to'} your favorites.` 
    });
  };

  if (!product) return <div className="p-20 text-center">Product offline.</div>;

  return (
    <div className="min-h-screen bg-white pb-32">
      <Header />
      
      <main className="max-w-[1500px] mx-auto px-4 py-8">
        {/* Real-Time Status Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-100">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                <Users className="w-4 h-4 text-primary animate-pulse" />
                <span>{viewers} people viewing this right now</span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-xs font-bold text-emerald-600">
                <TrendingUp className="w-4 h-4" />
                <span>High Demand: {Math.floor(Math.random() * 50) + 20} orders in last 24h</span>
              </div>
           </div>
           <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-primary">
              <Timer className="w-3.5 h-3.5" />
              Next Delivery: Tomorrow by 10 AM
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Gallery Column */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-4">
              <div className="relative aspect-square border rounded-3xl overflow-hidden bg-white group shadow-sm">
                <Image
                  src={images[selectedImage] || product.image}
                  alt={product.name}
                  fill
                  className="object-contain p-12 transition-transform duration-700 group-hover:scale-110"
                  priority
                />
                {product.videoUrl && (
                  <div className="absolute bottom-6 right-6">
                    <Button variant="secondary" className="rounded-full shadow-xl bg-white/80 backdrop-blur-md gap-2 font-bold">
                      <Play className="w-4 h-4" /> Watch Video
                    </Button>
                  </div>
                )}
                <div className="absolute top-6 right-6 flex flex-col gap-3">
                  <Button 
                    variant="secondary" 
                    size="icon" 
                    onClick={toggleWishlist}
                    className={`rounded-full shadow-2xl transition-all ${isInWishlist ? 'text-red-500 bg-red-50' : 'bg-white/80 backdrop-blur-md'}`}
                  >
                    <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </Button>
                  <Button variant="secondary" size="icon" className="rounded-full shadow-2xl bg-white/80 backdrop-blur-md">
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Thumbnail strip */}
              {images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                  {images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setSelectedImage(idx)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${selectedImage === idx ? 'border-primary' : 'border-transparent'}`}
                    >
                      <Image src={img} alt={`Thumb ${idx}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="space-y-2">
               <Badge variant="outline" className="border-primary/30 text-primary font-bold px-3 py-1 bg-primary/5 uppercase tracking-widest text-[10px]">ShopSphere Authenticated</Badge>
               <h1 className="text-3xl font-bold text-gray-900 leading-tight">{product.name}</h1>
               <Link href={`/?q=${product.brand}`} className="text-sm font-bold text-primary hover:underline block mt-1">
                Official {product.brand} Flagship Store
              </Link>
            </div>
            
            <div className="flex items-center gap-2 pb-6 border-b border-gray-100">
              <div className="flex items-center bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 mr-1.5" />
                <span className="text-sm font-bold text-amber-700">{product.rating}</span>
              </div>
              <span className="text-sm text-gray-500 font-medium">{product.reviewsCount.toLocaleString()} Verified Experiences</span>
            </div>

            {/* Pricing Section */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-3">
                {product.onSale && (
                  <span className="text-3xl text-red-600 font-light">-{Math.round((1 - (product.discountPrice! / product.price)) * 100)}%</span>
                )}
                <div className="flex items-start">
                  <span className="text-lg mt-1 font-bold">$</span>
                  <span className="text-5xl font-bold tracking-tighter">{(product.discountPrice || product.price).toFixed(0)}</span>
                  <span className="text-xl mt-1 font-bold">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                </div>
              </div>
              {product.onSale && (
                <p className="text-sm font-medium text-gray-500">List: <span className="line-through">${product.price.toFixed(2)}</span></p>
              )}
            </div>

            {/* Variants Section */}
            {product.variants && (
              <div className="space-y-6 pt-4">
                {product.variants.colors && (
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-gray-500">Select Color</Label>
                    <div className="flex gap-3">
                      {product.variants.colors.map(color => (
                        <button 
                          key={color} 
                          onClick={() => setSelectedColor(color)}
                          className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColor === color ? 'border-primary ring-2 ring-primary/20' : 'border-transparent'}`}
                          style={{ backgroundColor: color.toLowerCase() }}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                )}
                {product.variants.sizes && (
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-gray-500">Select Size</Label>
                    <div className="flex gap-3">
                      {product.variants.sizes.map(size => (
                        <button 
                          key={size} 
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 rounded-xl border-2 font-bold text-sm transition-all ${selectedSize === size ? 'border-primary bg-primary/5 text-primary' : 'border-gray-100 bg-gray-50 text-gray-600'}`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* AI Insights Card */}
            <Card className="bg-blue-50/40 p-6 rounded-3xl border border-blue-100/50 relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <div className="p-1.5 bg-blue-600 rounded-lg">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-700">SphereAI Analysis</span>
              </div>
              <p className="text-sm leading-relaxed text-blue-900 font-medium italic">
                {enhancedDesc || "Our neural engine is synthesizing real-time feedback and market data for this premium device..."}
              </p>
            </Card>

            <div className="space-y-4">
              <h3 className="font-bold text-lg flex items-center gap-2">
                <Info className="w-5 h-5 text-gray-400" /> Executive Features
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {product.features.map(feat => (
                  <li key={feat} className="text-sm text-gray-700 flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Buy Box */}
          <div className="lg:col-span-3">
            <Card className="rounded-3xl border border-gray-200 shadow-2xl sticky top-28 bg-white overflow-hidden">
              <div className="p-6 space-y-6">
                <div className="flex items-start justify-between">
                   <div className="flex items-start">
                      <span className="text-sm mt-1 font-bold">$</span>
                      <span className="text-3xl font-bold tracking-tight">{(product.discountPrice || product.price).toFixed(0)}</span>
                      <span className="text-sm mt-1 font-bold">{( (product.discountPrice || product.price) % 1 ).toFixed(2).split('.')[1]}</span>
                   </div>
                   {product.onSale && (
                     <Badge className="bg-red-600 text-white border-none font-bold">MEGA DEAL</Badge>
                   )}
                </div>

                <div className="space-y-4 text-sm font-medium">
                  <div className="flex items-start gap-3">
                    <Truck className="w-5 h-5 text-gray-400 shrink-0" />
                    <div>
                      <p className="text-emerald-700 font-bold">FREE Global Shipping</p>
                      <p className="text-[11px] text-gray-500">Order within 8h to receive by <span className="text-foreground font-bold underline">Friday</span></p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex items-center justify-between">
                    <Label className="font-bold">Quantity</Label>
                    <div className="flex items-center border rounded-xl overflow-hidden h-10">
                      <Button variant="ghost" size="icon" className="h-full rounded-none px-2" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                        <Minus className="w-3 h-3" />
                      </Button>
                      <span className="w-10 text-center font-bold text-sm">{quantity}</span>
                      <Button variant="ghost" size="icon" className="h-full rounded-none px-2" onClick={() => setQuantity(Math.min(10, quantity + 1))}>
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 text-lg font-bold ${product.stock < 20 ? 'text-red-600' : 'text-emerald-700'}`}>
                    {product.stock > 0 ? (
                      <>
                        <div className="w-2 h-2 rounded-full bg-current animate-pulse" />
                        {product.stock < 10 ? `Only ${product.stock} units left!` : 'In Stock & Prime Ready'}
                      </>
                    ) : 'Currently Unavailable'}
                  </div>

                  <div className="space-y-2">
                    <Button onClick={addToCart} className="w-full h-12 bg-primary hover:bg-primary/90 text-white rounded-xl shadow-lg shadow-primary/20 font-bold text-lg">
                      Add to Bag
                    </Button>
                    <Button onClick={buyNow} className="w-full h-12 bg-accent hover:bg-accent/90 text-white rounded-xl shadow-lg shadow-accent/20 font-bold text-lg">
                      Purchase Now
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-y-2 text-xs text-gray-500 pt-2 border-t">
                  <span>Authorized Merchant</span>
                  <span className="text-gray-900 font-bold">{product.soldBy || 'ShopSphere HQ'}</span>
                  <span>Origin</span>
                  <span className="text-gray-900 font-bold">{product.shipsFrom || 'California, USA'}</span>
                </div>
              </div>
              
              <div className="bg-gray-50 p-6 flex flex-col gap-4 border-t">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <div className="text-[10px]">
                    <p className="font-bold uppercase tracking-widest text-gray-900">End-to-End Secure</p>
                    <p className="text-gray-500">ShopSphere Guard™ active</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Separator className="my-20" />

        {/* Details & Reviews Tabs */}
        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="insights">
            <TabsList className="bg-transparent border-b rounded-none h-14 w-full justify-start gap-12 mb-10 overflow-x-auto no-scrollbar">
              <TabsTrigger value="insights" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold h-full">
                SphereScore™
              </TabsTrigger>
              <TabsTrigger value="specs" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold h-full">
                Technical Data
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:border-b-4 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-0 text-lg font-bold h-full">
                Customer Feed
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="insights">
              {analyzing ? (
                <div className="flex flex-col items-center py-20 gap-4 text-gray-400">
                  <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Analyzing Customer Sentiment...</p>
                </div>
              ) : analysis ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                  <div className="md:col-span-2 space-y-8">
                    <div className="bg-gray-50/50 p-8 rounded-3xl border border-dashed border-gray-200">
                      <h4 className="font-bold text-xl mb-4 flex items-center gap-2 text-primary">
                        <Sparkles className="w-5 h-5" /> Executive Summary
                      </h4>
                      <p className="text-gray-700 leading-relaxed font-medium text-lg italic pl-6 border-l-4 border-primary">"{analysis.summary}"</p>
                    </div>
                  </div>
                  <div className="bg-white p-8 rounded-[2.5rem] border shadow-2xl shadow-primary/5 text-center flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="relative mb-6 z-10">
                      <div className="text-5xl font-bold tracking-tighter text-primary">{analysis.recommendationScore}</div>
                      <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">SphereScore</div>
                    </div>
                    <p className="text-[11px] text-gray-500 font-medium px-4 italic">Synthesized from global purchase signals.</p>
                  </div>
                </div>
              ) : null}
            </TabsContent>

            <TabsContent value="specs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex flex-col border-b border-gray-100 pb-4">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest mb-1">{key}</span>
                    <span className="text-lg font-medium text-gray-800">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews">
              <div className="space-y-12">
                {reviews.map(review => (
                  <div key={review.id} className="space-y-4 p-8 bg-gray-50/30 rounded-3xl border border-gray-100">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-lg font-bold text-primary">
                        {review.userName.charAt(0)}
                      </div>
                      <div>
                        <span className="text-lg font-bold block">{review.userName}</span>
                        <div className="flex items-center gap-2">
                           <Badge className="bg-emerald-100 text-emerald-700 border-none font-bold text-[10px] px-2">VERIFIED</Badge>
                           <span className="text-[10px] text-gray-400 font-bold">{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                       {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                      ))}
                    </div>
                    <p className="text-base text-gray-700 leading-relaxed font-medium">{review.comment}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
