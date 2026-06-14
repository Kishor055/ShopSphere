"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ChevronRight, CreditCard, MapPin, Package, ShieldCheck } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem('charthub_cart');
    if (saved) setCartItems(JSON.parse(saved));
  }, []);

  const subtotal = cartItems.reduce((acc, item: any) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax + 15;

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
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold mb-4">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">Your transaction was successful. Redirecting to your dashboard...</p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => router.push('/')}>Back to Home</Button>
            <Button variant="outline" onClick={() => router.push('/dashboard')}>View Orders</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="flex items-center gap-4 mb-12">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step >= 1 ? 'bg-primary text-white' : 'bg-secondary'}`}>1</div>
            <span className={`text-sm font-bold ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>Shipping</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step >= 2 ? 'bg-primary text-white' : 'bg-secondary'}`}>2</div>
            <span className={`text-sm font-bold ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>Payment</span>
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${step >= 3 ? 'bg-primary text-white' : 'bg-secondary'}`}>3</div>
            <span className={`text-sm font-bold ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>Confirm</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {step === 1 && (
              <Card className="rounded-[2rem] border-none shadow-sm">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <MapPin className="w-6 h-6 text-primary" /> Shipping Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fname">First Name</Label>
                      <Input id="fname" placeholder="John" className="rounded-xl h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lname">Last Name</Label>
                      <Input id="lname" placeholder="Doe" className="rounded-xl h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address">Full Address</Label>
                    <Input id="address" placeholder="123 Silicon Valley Blvd" className="rounded-xl h-12" />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2"><Label>City</Label><Input className="rounded-xl h-12" /></div>
                    <div className="space-y-2"><Label>State</Label><Input className="rounded-xl h-12" /></div>
                    <div className="space-y-2"><Label>Zip</Label><Input className="rounded-xl h-12" /></div>
                  </div>
                  <Button size="lg" className="w-full h-14 rounded-xl font-bold" onClick={() => setStep(2)}>
                    Continue to Payment
                  </Button>
                </CardContent>
              </Card>
            )}

            {step === 2 && (
              <Card className="rounded-[2rem] border-none shadow-sm">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-primary" /> Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex-col gap-2 rounded-2xl border-primary bg-primary/5">
                      <CreditCard className="w-5 h-5" />
                      <span className="text-xs font-bold">Credit/Debit Card</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col gap-2 rounded-2xl">
                      <Package className="w-5 h-5" />
                      <span className="text-xs font-bold">Pay on Delivery</span>
                    </Button>
                  </div>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label>Card Number</Label>
                      <Input placeholder="0000 0000 0000 0000" className="rounded-xl h-12" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2"><Label>Expiry</Label><Input placeholder="MM/YY" className="rounded-xl h-12" /></div>
                      <div className="space-y-2"><Label>CVV</Label><Input placeholder="***" className="rounded-xl h-12" /></div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="ghost" size="lg" className="flex-1 h-14 rounded-xl font-bold" onClick={() => setStep(1)}>Back</Button>
                    <Button size="lg" className="flex-[2] h-14 rounded-xl font-bold" onClick={() => setStep(3)}>Continue</Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {step === 3 && (
              <Card className="rounded-[2rem] border-none shadow-sm">
                <CardHeader className="p-8 pb-0">
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <ShieldCheck className="w-6 h-6 text-primary" /> Review & Confirm
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="p-6 bg-secondary/30 rounded-2xl space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-2">Shipping Address</h4>
                        <p className="text-sm">John Doe<br />123 Silicon Valley Blvd<br />San Francisco, CA 94107</p>
                      </div>
                      <Button variant="link" onClick={() => setStep(1)}>Edit</Button>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest text-primary mb-2">Payment Info</h4>
                        <p className="text-sm">Visa ending in 4242</p>
                      </div>
                      <Button variant="link" onClick={() => setStep(2)}>Edit</Button>
                    </div>
                  </div>
                  <Button size="lg" className="w-full h-16 rounded-[1.5rem] font-bold text-xl shadow-xl shadow-primary/20" onClick={handlePlaceOrder}>
                    Place Order - ${total.toFixed(2)}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="lg:col-span-1">
            <Card className="rounded-[2rem] border-none sticky top-24 bg-card shadow-lg">
              <CardHeader className="p-8">
                <CardTitle className="text-xl font-headline">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-8 pt-0 space-y-6">
                <div className="space-y-4">
                  {cartItems.map((item: any) => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center font-bold text-[10px]">{item.quantity}x</div>
                        <span className="font-medium line-clamp-1">{item.name}</span>
                      </div>
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <Separator />
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (12%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Shipping</span>
                    <span>$15.00</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
                <div className="pt-4 text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold flex items-center justify-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-emerald-500" /> Secure Encryption Active
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}