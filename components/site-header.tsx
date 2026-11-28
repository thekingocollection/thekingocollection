'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, UserRound } from 'lucide-react';
import { useStore } from '@/components/store-provider';

export function SiteHeader() {
  const { cart } = useStore();
  const pathname = usePathname();
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  return (
    <>
      <div className="announcement">A LITTLE SOMETHING, MADE JUST FOR THEM <span>✳</span> PERSONALIZED WITH LOVE</div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="The Kingo Collection home"><span className="brand-mark">K</span><span className="brand-type">THE KINGO COLLECTION<small>THOUGHTFUL GIFTS, MADE PERSONAL</small></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation"><Link className={pathname === '/' ? 'nav-active' : ''} href="/#shop">Shop all</Link><Link href="/#shop">Personalized</Link><Link href="/#our-story">Our story</Link></nav>
        <Link className="cart-link" href="/login" aria-label="Customer account"><UserRound size={18}/><span>Account</span></Link><Link className="cart-link" href="/cart" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={19} strokeWidth={1.6} /><span>Bag</span>{count > 0 && <b>{count}</b>}</Link>
      </header>
    </>
  );
}
