'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, PackageCheck } from 'lucide-react';

export default function OrderSuccessPage() {
  const [orderId, setOrderId] = useState('');
  useEffect(() => { setOrderId(new URLSearchParams(window.location.search).get('order') || ''); }, []);
  return <main className="page-shell order-success-page">
    <div className="order-success-card">
      <CheckCircle2 size={48} strokeWidth={1.4}/>
      <span className="eyebrow">THANK YOU FOR SHOPPING WITH TKC</span>
      <h1>Your order is <em>placed.</em></h1>
      <p>Your payment confirmation has been received. We have saved your order and customization details.</p>
      {orderId && <div className="order-reference"><span>YOUR ORDER ID</span><strong>{orderId}</strong></div>}
      <p className="order-next-step"><PackageCheck size={17}/> Our team will prepare your handmade gift and update the order status as it moves forward.</p>
      <Link className="button button-dark" href="/#shop">Continue shopping</Link>
    </div>
  </main>;
}
