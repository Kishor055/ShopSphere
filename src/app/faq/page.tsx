
"use client";

import Header from '@/components/layout/header';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle, Mail, Phone, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function FAQPage() {
  const faqs = [
    {
      q: "What is ShopSphere Plus?",
      a: "ShopSphere Plus is our premium membership tier offering unlimited free delivery, early access to lightning deals, and exclusive content via ShopSphere Originals."
    },
    {
      q: "How do NexCoins work?",
      a: "NexCoins are earned on every purchase. You can redeem 10 NexCoins for $1 off your next order. They are automatically applied at checkout if you choose to use them."
    },
    {
      q: "Can I sell my products on ShopSphere?",
      a: "Yes! Any registered user can apply for a Seller account via the Seller Console. We support individual artisans and large-scale distributors."
    },
    {
      q: "What is the return policy?",
      a: "Most items can be returned within 30 days of receipt. Electronics may have a specific 15-day window. Please check the 'Returns' section of your order for specific item details."
    },
    {
      q: "How secure is my payment information?",
      a: "We use enterprise-grade encryption and partner with world-class payment processors like Stripe and PayPal. Your full card details are never stored on our servers."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl font-headline font-bold mb-4">How can we help <span className="text-primary">you</span>?</h1>
          <p className="text-muted-foreground">Search our knowledge base or browse frequently asked questions.</p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-none bg-card rounded-2xl px-6">
              <AccordionTrigger className="text-lg font-bold hover:no-underline">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="text-center p-8 bg-primary/5 border-none rounded-3xl">
            <CardContent className="p-0">
              <Mail className="w-6 h-6 text-primary mx-auto mb-4" />
              <h4 className="font-bold mb-2">Email Support</h4>
              <p className="text-xs text-muted-foreground mb-4">Response within 24h</p>
              <Button variant="outline" size="sm" className="w-full rounded-xl">Contact Us</Button>
            </CardContent>
          </Card>
          <Card className="text-center p-8 bg-accent/5 border-none rounded-3xl">
            <CardContent className="p-0">
              <Phone className="w-6 h-6 text-accent mx-auto mb-4" />
              <h4 className="font-bold mb-2">24/7 Hotline</h4>
              <p className="text-xs text-muted-foreground mb-4">Priority for Plus members</p>
              <Button variant="outline" size="sm" className="w-full rounded-xl">Call Now</Button>
            </CardContent>
          </Card>
          <Card className="text-center p-8 bg-emerald-50 border-none rounded-3xl">
            <CardContent className="p-0">
              <MessageSquare className="w-6 h-6 text-emerald-600 mx-auto mb-4" />
              <h4 className="font-bold mb-2">Live Chat</h4>
              <p className="text-xs text-muted-foreground mb-4">Instant assistance</p>
              <Button variant="outline" size="sm" className="w-full rounded-xl text-emerald-600">Start Chat</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
