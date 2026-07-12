
"use client";

import Header from '@/components/layout/header';
import { ShieldCheck, Lock, Eye, Server } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <ShieldCheck className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-headline font-bold">Privacy <span className="text-primary">Policy</span></h1>
        </div>

        <div className="prose prose-blue max-w-none space-y-12 text-muted-foreground">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Eye className="w-5 h-5 text-primary" /> Data Collection
            </h2>
            <p>
              ShopSphere collects information that you provide directly to us when you create an account, browse our marketplace, or make a purchase. This includes your name, email address, phone number, shipping address, and payment preferences.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" /> How We Use Data
            </h2>
            <p>
              We use your data to personalize your shopping experience, process transactions, and improve our AI-driven recommendation engine. We do not sell your personal information to third parties.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Order fulfillment and delivery tracking</li>
              <li>Personalized product recommendations</li>
              <li>Fraud prevention and security monitoring</li>
              <li>Marketing communications (opt-in only)</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Lock className="w-5 h-5 text-primary" /> Security Measures
            </h2>
            <p>
              We implement industry-standard security protocols, including SSL encryption and secure Firebase backend architecture, to protect your data. All sensitive payment processing is handled by PCI-DSS compliant partners.
            </p>
          </section>
          
          <p className="text-sm italic pt-12 border-t">
            Last Updated: October 2024. For questions regarding your data, please contact privacy@shopsphere.io
          </p>
        </div>
      </main>
    </div>
  );
}
