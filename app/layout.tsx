import type { Metadata } from 'next';
import './globals.css';
import { StoreProvider } from '@/components/store-provider';
import { SiteHeader } from '@/components/site-header';
import { MetaPixel } from '@/components/meta-pixel';

export const metadata: Metadata = {
  title: 'The Kingo Collection | Personalized Handmade Gifts in India',
  description: 'Shop handmade personalized gifts, embroidery hoops and photo frames from The Kingo Collection. Customize with names, photos and messages.',
  metadataBase: new URL('https://thekingocollection.vercel.app'),
  openGraph: {
    title: 'The Kingo Collection',
    description: 'Thoughtful gifts, made personal.',
    type: 'website',\n    url: 'https://thekingocollection.vercel.app',\n    siteName: 'The Kingo Collection'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <SiteHeader />\n          <MetaPixel/>
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
