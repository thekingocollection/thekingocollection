'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, UserRound, Menu, X } from 'lucide-react';
import { useStore } from '@/components/store-provider';

export function SiteHeader() {
  const { cart } = useStore();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const closeMenu = () => setMenuOpen(false);
  if (pathname.startsWith('/studio')) return null;
  return (
    <>
      <div className="announcement">HANDCRAFTED WITH LOVE <span>✳</span> CUSTOMIZATION AVAILABLE</div>
      <header className="site-header">
        <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
        <Link className="brand" href="/" aria-label="The Kingo Collection home" onClick={closeMenu}><span className="brand-mark">K</span><span className="brand-type">THE KINGO COLLECTION<small>GIFTS THAT TELL YOUR STORY</small></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation"><Link className={pathname === '/' ? 'nav-active' : ''} href="/">Home</Link><Link href="/#shop">Shop</Link><Link href="/custom-gift-request">Custom gifts</Link><Link href="/about">About us</Link><Link href="/contact">Contact</Link></nav>
        <div className="header-actions"><Link className="cart-link" href="/login" aria-label="Customer account"><UserRound size={18}/><span>Account</span></Link><Link className="cart-link" href="/cart" aria-label={`Shopping bag, ${count} items`}><ShoppingBag size={19} strokeWidth={1.6} /><span>Bag</span>{count > 0 && <b>{count}</b>}</Link></div>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation"><Link href="/#shop" onClick={closeMenu}>Shop all gifts</Link><Link href="/custom-gift-request" onClick={closeMenu}>Request a custom gift</Link><Link href="/about" onClick={closeMenu}>Our story</Link><Link href="/contact" onClick={closeMenu}>Contact</Link><Link href="/login" onClick={closeMenu}>My account</Link></nav>}
      </header>
    </>
  );
}
