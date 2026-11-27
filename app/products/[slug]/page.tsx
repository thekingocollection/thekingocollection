'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, Heart, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/components/store-provider';
import { formatPrice } from '@/lib/catalog';

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const { products, addToCart } = useStore();
  const product = products.find(item => item.slug === params.slug);
  const [personalization, setPersonalization] = useState('');
  const [added, setAdded] = useState(false);
  if (!product) return <main className="page-shell not-found"><span className="eyebrow">A LITTLE DETOUR</span><h1>We couldn't find <em>that gift.</em></h1><p>It may have been moved or is no longer available.</p><Link href="/#shop" className="button button-dark">Back to the collection <span>↗</span></Link></main>;

  return <main className="page-shell product-page">
    <Link href="/#shop" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link>
    <div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="eyebrow">{product.category.toUpperCase()} {product.tag ? ` · ${product.tag}` : ''}</span><h1>{product.name.split(' ').slice(0, -1).join(' ')} <em>{product.name.split(' ').slice(-1)}</em></h1><strong className="detail-price">{formatPrice(product.price)}</strong><p className="detail-description">{product.description}</p><div className="detail-perks"><span><Heart size={16} /> Made with care</span><span><MessageCircle size={16} /> Gift note available</span></div>
      {product.personalization && <label className="personalization-field">Make it personal <span>Optional · name, date, or short message</span><input value={personalization} onChange={event => setPersonalization(event.target.value)} maxLength={80} placeholder="e.g. Maya · 12.06.25" /></label>}
      <button className="button button-dark full-button" onClick={() => { addToCart(product.id, 1, personalization.trim()); setAdded(true); window.setTimeout(() => setAdded(false), 2200); }}>{added ? <><Check size={17} /> Added to your bag</> : <>Add to your bag <span>{formatPrice(product.price)}</span></>}</button><p className="detail-fineprint">Your order is an enquiry until confirmed with our team. Payment and delivery are arranged directly.</p>
    </div></div>
  </main>;
}
