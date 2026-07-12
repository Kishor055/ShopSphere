
import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import RealTimeSocialProof from '@/components/ai/real-time-social-proof';
import ShoppingAssistant from '@/components/ai/shopping-assistant';
import { FirebaseClientProvider } from '@/firebase';
import FirebaseErrorListener from '@/components/FirebaseErrorListener';

export const metadata: Metadata = {
  title: 'ShopSphere | Enterprise AI-Powered E-Commerce',
  description: 'Shop Smarter. Live Better. The world\'s most intelligent online shopping ecosystem.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'ShopSphere',
  },
};

export const viewport: Viewport = {
  themeColor: '#131921',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground min-h-screen selection:bg-primary selection:text-white">
        <FirebaseClientProvider>
          <FirebaseErrorListener />
          {children}
          <ShoppingAssistant />
          <RealTimeSocialProof />
          <Toaster />
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
