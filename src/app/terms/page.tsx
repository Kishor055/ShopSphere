
"use client";

import Header from '@/components/layout/header';
import { FileText, Gavel, Scale, AlertTriangle } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="flex items-center gap-4 mb-12">
          <FileText className="w-10 h-10 text-primary" />
          <h1 className="text-4xl font-headline font-bold">Terms of <span className="text-primary">Service</span></h1>
        </div>

        <div className="prose prose-blue max-w-none space-y-12 text-muted-foreground">
          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" /> Agreement to Terms
            </h2>
            <p>
              By accessing or using ShopSphere, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Gavel className="w-5 h-5 text-primary" /> User Conduct
            </h2>
            <p>
              Users are expected to provide accurate information and engage in fair transactions. Any attempt to manipulate our pricing, AI recommendation systems, or fraudulent use of the loyalty program will result in immediate account termination.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" /> Limitation of Liability
            </h2>
            <p>
              ShopSphere and its suppliers shall not be liable for any damages arising out of the use or inability to use the platform. Our liability is limited to the maximum extent permitted by law.
            </p>
          </section>
          
          <p className="text-sm italic pt-12 border-t">
            Last Updated: October 2024. Use of this site signifies your agreement to these terms.
          </p>
        </div>
      </main>
    </div>
  );
}
