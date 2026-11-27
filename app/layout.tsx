import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/store-provider';
import { SiteHeader } from '@/components/site-header';

export const metadata: Metadata = {
  title: 'The Kingo Collection | Thoughtful gifts, made personal',
  description: 'Handmade keepsakes and personalized gifts, thoughtfully made for the moments that matter.',
  metadataBase: new URL('https://thekingocollection.vercel.app'),
  openGraph: {
    title: 'The Kingo Collection',
    description: 'Thoughtful gifts, made personal.',
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteHeader />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
