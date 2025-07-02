import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Providers } from './providers';
import './globals.css';
import { NuqsAdapter } from 'nuqs/adapters/next';

export const metadata: Metadata = {
  title: 'E-commerce Virtual Scroll',
  description: 'High-performance e-commerce platform with virtual scrolling',
  keywords: 'ecommerce, virtual scroll, products, shopping',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <NuqsAdapter>
            <Suspense fallback={<div>Loading...</div>}>
              {children}
            </Suspense>
          </NuqsAdapter>
        </Providers>
      </body>
    </html>
  );
}
