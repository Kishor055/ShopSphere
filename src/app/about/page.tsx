
"use client";

import Header from '@/components/layout/header';
import { Globe, ShieldCheck, Zap, Users, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-20 max-w-5xl">
        <div className="text-center mb-20">
          <Badge className="bg-primary/10 text-primary border-none mb-4 px-4 py-1">EST. 2024</Badge>
          <h1 className="text-6xl font-headline font-bold mb-6">Redefining the <span className="text-primary">Marketplace</span></h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">ShopSphere is an AI-first e-commerce ecosystem designed to empower millions of users to shop smarter and sellers to scale faster.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: Globe, title: 'Global Reach', desc: 'Connecting buyers and sellers across 120+ countries.' },
            { icon: ShieldCheck, title: 'Enterprise Security', desc: 'Banking-grade encryption for every transaction.' },
            { icon: Sparkles, title: 'AI-Powered', desc: 'Predictive intelligence tailored to your unique tastes.' }
          ].map((feature, i) => (
            <Card key={i} className="rounded-[2rem] border-none shadow-xl bg-card p-6">
              <CardContent className="p-0 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-secondary/20 rounded-[3rem] p-12 text-center border border-dashed border-border">
          <h2 className="text-3xl font-headline font-bold mb-6 flex items-center justify-center gap-3">
            <Users className="w-8 h-8 text-primary" /> The ShopSphere Mission
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Our mission is to create a frictionless global economy where technology serves the consumer. 
            Through advanced GenAI integrations and secure Firebase architecture, we provide a platform 
            that isn't just a store, but a partner in your lifestyle and business growth.
          </p>
        </div>
      </main>
    </div>
  );
}

import { Badge } from '@/components/ui/badge';
