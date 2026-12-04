'use client';

import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { formatPrice } from '@/lib/catalog';

function customizationLines(value?: string): { label: string; value: string }[] {
  if (!value) return [];
  try {
    const data = JSON.parse(value);
    if (typeof data !== 'object' || !data) return [{ label: 'Customization', value }];
    return [
      ['Name', data.name], ['Date / occasion', data.date], ['Color', data.color],
      ['Size', data.size], ['Instructions', data.instructions],
      ['Reference photo', data.photoUrl ? 'Uploaded' : ''],
    ].filter((item): item is [string, string] => Boolean(item[1])).map(([label, text]) => ({ label, value: text }));
  } catch { return [{ label: 'Customization', value }]; }
}

export default function CartPage() {
  const { cart, products, updateQuantity, removeFromCart } = useStore();
  const detailed = cart.map(line => { const product = products.find(item => item.id === line.productId); let detail: any = {}; try { detail = JSON.parse(line.personalization || '{}'); } catch {} const extras: Record<string, number> = { Standard: 0, '5 inch': 0, '8 inch': 0, '10 inch': 100, '12 inch': 250 }; const unitPrice = (product?.price || 0) + (extras[detail.size || 'Standard'] ?? 0) + (detail.giftWrap ? 99 : 0); return { ...line, product, unitPrice }; }).filter(line => line.product);
  const subtotal = detailed.reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);
  return <main className="page-shell cart-page">
    <Link href="/#shop" className="back-link"><ArrowLeft size={15} /> Continue shopping</Link>
    <div className="page-title"><span className="eyebrow">YOUR LITTLE FINDS</span><h1>Your <em>bag.</em></h1></div>
    {!detailed.length ? <div className="empty-cart"><ShoppingBag size={32} strokeWidth={1.3} /><h2>Your bag is taking a little breather.</h2><p>Find something thoughtful to make their day.</p><Link className="button button-dark" href="/#shop">Explore gifts <span>↗</span></Link></div> : <div className="cart-layout">
      <div className="cart-lines">{detailed.map(line => <article className="cart-line" key={line.productId + (line.personalization || '')}><Link href={`/products/${line.product!.slug}`} className="cart-thumb"><img src={line.product!.image} alt="" /></Link><div className="cart-line-copy"><Link href={`/products/${line.product!.slug}`} className="product-name">{line.product!.name}</Link><span className="product-category">{formatPrice(line.unitPrice)} each</span>{customizationLines(line.personalization).length > 0 && <div className="personalization-note">{customizationLines(line.personalization).map(item => <span key={item.label}><b>{item.label}:</b> {item.value}</span>)}</div>}<div className="quantity-control"><button onClick={() => updateQuantity(line.productId, line.quantity - 1, line.personalization)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.productId, line.quantity + 1, line.personalization)} aria-label="Increase quantity"><Plus size={13} /></button></div></div><div className="cart-line-end"><strong>{formatPrice(line.unitPrice * line.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(line.productId, line.personalization)} aria-label={`Remove ${line.product!.name}`}><Trash2 size={16} /></button></div></article>)}</div>
      <aside className="order-summary"><span className="eyebrow">A LITTLE SUMMARY</span><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p className="shipping-note">Delivery charges, if any, will be confirmed before dispatch.</p><Link className="button button-dark full-button" href="/checkout">Proceed to secure checkout <span>↗</span></Link><p className="checkout-safe">Secure online payment powered by Razorpay when configured.</p></aside>
    </div>}
  </main>;
}
