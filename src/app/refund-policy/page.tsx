
"use client";

import Header from '@/components/layout/header';
import { RefreshCcw, ShieldCheck, Clock, AlertCircle } from 'lucide-react';

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <RefreshCcw className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-headline font-bold">Refund <span className="text-primary">Policy</span></h1>
        </div>

        <div className="prose prose-blue max-w-none space-y-12 text-muted-foreground">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" /> 30-Day Guarantee
            </h2>
            <p>
              We want you to be completely satisfied with your purchase. If you're not happy, you can request a full refund within 30 days of delivery for most items.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" /> Eligibility
            </h2>
            <p>To be eligible for a refund, your item must be:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>In the same condition that you received it</li>
              <li>Unworn or unused, with tags</li>
              <li>In its original packaging</li>
              <li>Accompanied by the receipt or proof of purchase</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" /> Processing Time
            </h2>
            <p>
              Once your return is received and inspected, we will notify you of the approval or rejection of your refund. If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within 7-10 business days.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
