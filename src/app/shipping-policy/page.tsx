
"use client";

import Header from '@/components/layout/header';
import { Truck, Globe, Timer, PackageCheck } from 'lucide-react';

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <Truck className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-headline font-bold">Shipping <span className="text-primary">Policy</span></h1>
        </div>

        <div className="prose prose-blue max-w-none space-y-12 text-muted-foreground">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" /> Global Delivery
            </h2>
            <p>
              ShopSphere ships to over 120 countries. We partner with leading logistics providers like DHL, FedEx, and UPS to ensure your items arrive safely and on time.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Timer className="w-5 h-5 text-primary" /> Delivery Estimates
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Domestic (USA):</strong> 2-5 business days</li>
              <li><strong>International Standard:</strong> 7-14 business days</li>
              <li><strong>International Express:</strong> 3-7 business days</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-primary" /> Tracking
            </h2>
            <p>
              Once your order has shipped, you will receive an email with your tracking number. You can also track your package in real-time via the ShopSphere Command Center.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
