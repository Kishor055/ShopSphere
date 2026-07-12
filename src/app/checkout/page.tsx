
"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ChevronRight, CreditCard, MapPin, Package, ShieldCheck, Truck, FileText } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';
import { Switch } from '@/components/ui/switch';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [pinCode, setPinCode] = useState('');
  const [isPinValid, setIsPinValid] = useState<boolean | null>(null);
  const [useGst, setUseGst] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('charthub_cart');
    if (saved) setCartItems(JSON.parse(saved));
  }, []);

  const subtotal = cartItems.reduce((acc, item: any) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax + 15;

  const checkPin = () => {
    // Simulated PIN check logic
    setIsPinValid(pinCode.length === 5 || pinCode.length === 6);
  };

  const handlePlaceOrder = () => {
    setStep(4);
    localStorage.removeItem('charthub_cart');
    window.dispatchEvent(new Event('cart-updated'));
    setTimeout(() => {
      router.push('/dashboard');
    }, 3000);
  };

  if (step === 4) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">Thank you for choosing ShopSphere. Your order ID #SPH-{(Math.random() * 1000000).toFixed(0)} has been received and is being processed.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => router.push('/')} className="rounded-xl h-12">Return to Shopping</Button>
            <Button variant="outline" onClick={() => router.push('/dashboard')} className="rounded-xl h-12">Track My Order</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Header />
      <main className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="flex items-center gap-4 mb-12 overflow-x-auto no-scrollbar pb-2">
          {[
            { n: 1, l: 'Shipping' },
            { n: 2, l: 'Payment' },
            { n: 3, l: 'Review' }
          ].map((s, idx) => (
            <div key={s.n} className="flex items-center shrink-0">
              <div className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step >= s.n ? 'bg-primary text-white' : 'bg-white border text-muted-foreground'}`}>{s.n}</div>
                <span className={`text-sm font-bold ${step >= s.n ? 'text-primary' : 'text-muted-foreground'}`}>{s.l}</span>
              </div>
              {idx < 2 && <ChevronRight className="w-4 h-4 mx-4 text-muted-foreground" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            {step === 1 && (
              <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" /> Delivery Logistics
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                    <Label className="text-xs font-bold uppercase tracking-widest text-primary mb-3 block">Check Serviceability</Label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Enter ZIP / PIN Code" 
                        value={pinCode}
                        onChange={(e) => setPinCode(e.target.value)}
                        className="rounded-xl h-12 bg-white" 
                      />
                      <Button onClick={checkPin} variant="secondary" className="h-12 rounded-xl px-6 font-bold">Check</Button>
                    </div>
                    {isPinValid === true && <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1"><Truck className="w-3 h-3" /> Express delivery available for this region!</p>}
                    {isPinValid === false && <p className="text-xs text-destructive font-bold mt-2">Invalid code. Please verify.</p>}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2"><Label>First Name</Label><Input placeholder="Alex" className="rounded-xl h-12" /></div>
                    <div className="space-y-2"><Label>Last Name</Label><Input placeholder="Mercer" className="rounded-xl h-12" /></div>
                    <div className="md:col-span-2 space-y-2"><Label>Street Address</Label><Input placeholder="123 Enterprise Way" className="rounded-xl h-12" /></div>
                    <div className="space-y-2"><Label>City</Label><Input className="rounded-xl h-12" /></div>
                    <div className="space-y-2"><Label>State</Label><Input className="rounded-xl h-12" /></div>
                  </div>
                  
                  <Button size="lg" className="w-full h-14 rounded-2xl font-bold text-lg" onClick={() => setStep(2)}>
                    Proceed to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-primary" /> Secure Gateway
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-primary bg-primary/5 text-primary shadow-inner">
                      <CreditCard className="w-6 h-6" />
                      <span className="text-sm font-bold">Card / UPI / NetBanking</span>
                    </Button>
                    <Button variant="outline" className="h-24 flex-col gap-2 rounded-2xl border-gray-100 bg-gray-50">
                      <Package className="w-6 h-6 text-gray-400" />
                      <span className="text-sm font-bold text-gray-600">Cash on Delivery</span>
                    </Button>
                  </div>

                  <div className="p-6 bg-secondary/30 rounded-2xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-bold">Business GST Invoice</p>
                          <p className="text-xs text-muted-foreground">Claim tax benefits on this purchase</p>
                        </div>
                      </div>
                      <Switch checked={useGst} onCheckedChange={setUseGst} />
                    </div>
                    {useGst && <Input placeholder="Enter 15-digit GSTIN" className="h-12 rounded-xl bg-white mt-4" />}
                  </div>

                  <div className="flex gap-4">
                    <Button variant="ghost" size="lg" className="flex-1 h-14 rounded-2xl font-bold" onClick={() => setStep(1)}>Back</Button>
                    <Button size="lg" className="flex-[2] h-14 rounded-2xl font-bold text-lg" onClick={() => setStep(3)}>Review Order</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card className="rounded-[2.5rem] border-none shadow-sm overflow-hidden">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Final Authentication
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-[10px] uppercase font-bold tracking-widest text-primary">Shipping To</h4>
                        <Button variant="link" size="sm" className="h-auto p-0 text-xs font-bold" onClick={() => setStep(1)}>Edit</Button>
                      </div>
                      <p className="text-sm font-medium leading-relaxed">Alex Mercer<br />123 Enterprise Way<br />San Francisco, CA 94107</p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="text-[10px] uppercase font-bold tracking-widest text-primary">Payment Via</h4>
                        <Button variant="link" size="sm" className="h-auto p-0 text-xs font-bold" onClick={() => setStep(2)}>Edit</Button>
                      </div>
                      <p className="text-sm font-medium">Digital Wallet / Razorpay</p>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded w-fit uppercase">
                        <ShieldCheck className="w-3 h-3" /> Encrypted
                      </div>
                    </div>
                  </div>
                  
                  <Separator className="bg-gray-100" />

                  <Button size="lg" className="w-full h-16 rounded-[1.5rem] font-bold text-xl shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-transform" onClick={handlePlaceOrder}>
                    Confirm & Pay - ${total.toFixed(2)}
                  </Button>
                  <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">
                    By confirming, you agree to ShopSphere's Terms & Global Trade Policies.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <Card className="rounded-[2.5rem] border-none bg-white shadow-xl overflow-hidden">
                <CardHeader className="p-8 pb-4">
                  <CardTitle className="text-xl font-headline font-bold">Purchase Summary</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <div className="space-y-4 max-h-60 overflow-y-auto no-scrollbar pr-1">
                    {cartItems.map((item: any) => (
                      <div key={item.id} className="flex justify-between items-start gap-4">
                        <div className="flex gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[10px] font-bold shrink-0">{item.quantity}x</div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                            <p className="text-[10px] text-muted-foreground font-medium">{item.brand} • SKU: {item.sku || 'N/A'}</p>
                          </div>
                        </div>
                        <span className="text-sm font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Separator className="bg-gray-100" />
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Subtotal</span>
                      <span className="font-bold">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Global Logistics</span>
                      <span className="font-bold text-emerald-600">$15.00</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground font-medium">Taxes (12%)</span>
                      <span className="font-bold">${tax.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-dashed flex justify-between items-center">
                    <span className="text-lg font-headline font-bold">Grand Total</span>
                    <span className="text-3xl font-headline font-bold text-primary tracking-tighter">${total.toFixed(2)}</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-2xl border border-amber-100">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 font-bold text-xs">+50</div>
                    <p className="text-[10px] font-bold text-amber-800 leading-tight">EARN 50 NEXCOINS<br /><span className="text-amber-600 uppercase">Loyalty Reward</span></p>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col items-center gap-4 text-gray-400">
                <div className="flex gap-6">
                  <ShieldCheck className="w-8 h-8 opacity-50" />
                  <Truck className="w-8 h-8 opacity-50" />
                  <Package className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-center">ShopSphere Enterprise Protection Active</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
