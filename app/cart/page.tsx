'use client';

import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '@/components/store-provider';
import { formatPrice } from '@/lib/catalog';

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '') ?? '';

export default function CartPage() {
  const { cart, products, updateQuantity, removeFromCart, clearCart, createOrder } = useStore();
  const [message, setMessage] = useState('');
  const detailed = cart.map(line => ({ ...line, product: products.find(product => product.id === line.productId) })).filter(line => line.product);
  const subtotal = detailed.reduce((sum, line) => sum + line.product!.price * line.quantity, 0);

  function sendWhatsAppOrder() {
    if (!detailed.length) return;
    const order = createOrder(cart, subtotal);
    const lines = detailed.map(line => `• ${line.product!.name} × ${line.quantity}${line.personalization ? ` (Personalization: ${line.personalization})` : ''}`).join('\n');
    const text = `Hello! I'd like to enquire about this gift order.\nReference: ${order.id}\n\n${lines}\n\nEstimated total: ${formatPrice(subtotal)}\n\nPlease confirm availability, delivery, and payment details.`;
    clearCart();
    if (!whatsappNumber) {
      setMessage(`Your order draft ${order.id} is saved in this browser. Add NEXT_PUBLIC_WHATSAPP_NUMBER to .env.local to open WhatsApp.`);
      return;
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setMessage(`Order draft ${order.id} created. Please send the message in WhatsApp to confirm your enquiry.`);
  }

  return <main className="page-shell cart-page">
    <Link href="/#shop" className="back-link"><ArrowLeft size={15} /> Continue shopping</Link>
    <div className="page-title"><span className="eyebrow">YOUR LITTLE FINDS</span><h1>Your <em>bag.</em></h1></div>
    {message && <div className="notice" role="status">{message}</div>}
    {!detailed.length ? <div className="empty-cart"><ShoppingBag size={32} strokeWidth={1.3} /><h2>Your bag is taking a little breather.</h2><p>Find something thoughtful to make their day.</p><Link className="button button-dark" href="/#shop">Explore gifts <span>↗</span></Link></div> : <div className="cart-layout">
      <div className="cart-lines">{detailed.map(line => <article className="cart-line" key={line.productId}><Link href={`/products/${line.product!.slug}`} className="cart-thumb"><img src={line.product!.image} alt="" /></Link><div className="cart-line-copy"><Link href={`/products/${line.product!.slug}`} className="product-name">{line.product!.name}</Link><span className="product-category">{formatPrice(line.product!.price)} each</span>{line.personalization && <span className="personalization-note">Personalization: {line.personalization}</span>}<div className="quantity-control"><button onClick={() => updateQuantity(line.productId, line.quantity - 1)} aria-label="Decrease quantity"><Minus size={13} /></button><span>{line.quantity}</span><button onClick={() => updateQuantity(line.productId, line.quantity + 1)} aria-label="Increase quantity"><Plus size={13} /></button></div></div><div className="cart-line-end"><strong>{formatPrice(line.product!.price * line.quantity)}</strong><button className="remove-button" onClick={() => removeFromCart(line.productId)} aria-label={`Remove ${line.product!.name}`}><Trash2 size={16} /></button></div></article>)}</div>
      <aside className="order-summary"><span className="eyebrow">A LITTLE SUMMARY</span><div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p className="shipping-note">Shipping and final pricing are confirmed with you before payment.</p><button className="button button-dark full-button" onClick={sendWhatsAppOrder}>Enquire on WhatsApp <span>↗</span></button><p className="checkout-safe">This creates a local enquiry draft. No payment is taken online.</p></aside>
    </div>}
  </main>;
}
