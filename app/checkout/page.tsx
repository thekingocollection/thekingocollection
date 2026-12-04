'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { formatPrice } from '@/lib/catalog';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, products, clearCart } = useStore();
  const [form, setForm] = useState({ customerName:'', phone:'', address:'', pincode:'', city:'', state:'', note:'' });
  const [busy,setBusy]=useState(false); const [error,setError]=useState('');
  const lines=useMemo(()=>cart.map(line=>{const product=products.find(p=>p.id===line.productId);let detail:any={};try{detail=JSON.parse(line.personalization||'{}')}catch{}const extras:Record<string,number>={Standard:0,'5 inch':0,'8 inch':0,'10 inch':100,'12 inch':250};const unitPrice=(product?.price||0)+(extras[detail.size||'Standard']??0)+(detail.giftWrap?99:0);return {...line,product,detail,unitPrice};}).filter(line=>line.product),[cart,products]);
  const total=lines.reduce((sum,line)=>sum+line.unitPrice*line.quantity,0);
  async function pay(event:FormEvent){
    event.preventDefault();setBusy(true);setError('');
    try {
      if(!lines.length) throw new Error('Your cart is empty.');
      const created=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,items:lines.map(({productId,quantity,personalization})=>({productId,quantity,personalization}))})});
      const order=await created.json();if(!created.ok)throw new Error(order.error||'Unable to create order.');
      const paymentRes=await fetch('/api/payments/create',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({orderId:order.orderId})});
      const payment=await paymentRes.json();if(!paymentRes.ok)throw new Error(payment.error||'Payment setup failed.');
      if(!window.Razorpay) throw new Error('Payment window is still loading. Please try again.');
      const checkout=new window.Razorpay({
        key:payment.keyId,amount:payment.amount,currency:payment.currency,name:'THE KINGO COLLECTION',
        description:'Personalized gift order',order_id:payment.razorpayOrderId,
        prefill:{name:form.customerName,contact:form.phone},
        notes:{store_order_id:payment.storeOrderId},
        theme:{color:'#C9A227'},
        handler:async (response:Record<string,string>)=>{
          const verify=await fetch('/api/payments/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...response,storeOrderId:payment.storeOrderId})});
          const result=await verify.json();
          if(!verify.ok){setError(result.error||'Payment confirmation is pending. Save your payment ID and contact support.');return;}
          clearCart();router.push('/order-success?order='+encodeURIComponent(result.orderId));
        },
        modal:{ondismiss:()=>setBusy(false)}
      });
      checkout.open();
    } catch(e){setError(e instanceof Error?e.message:'Unable to start checkout.');setBusy(false);}
  }
  if(!lines.length)return <main className="page-shell cart-page"><h1>Your bag is empty.</h1><Link className="button button-dark" href="/#shop">Explore gifts</Link></main>;
  return <main className="page-shell cart-page">
    <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
    <Link href="/cart" className="back-link"><ArrowLeft size={15}/> Back to bag</Link>
    <div className="page-title"><span className="eyebrow">ALMOST YOURS</span><h1>Secure <em>checkout.</em></h1></div>
    <div className="cart-layout">
      <form className="admin-form" onSubmit={pay}>
        <h2>Delivery details</h2>
        <label>Full name<input required maxLength={120} value={form.customerName} onChange={e=>setForm({...form,customerName:e.target.value})}/></label>
        <label>10-digit mobile number<input required inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label>
        <label className="form-wide">Full delivery address<textarea required rows={3} maxLength={500} value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></label>
        <label>PIN code<input required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} value={form.pincode} onChange={e=>setForm({...form,pincode:e.target.value})}/></label>
        <label>City / Town<input required value={form.city} onChange={e=>setForm({...form,city:e.target.value})}/></label>
        <label>State<input required value={form.state} onChange={e=>setForm({...form,state:e.target.value})}/></label>
        <label className="form-wide">Additional order note (optional)<textarea rows={2} maxLength={1000} value={form.note} onChange={e=>setForm({...form,note:e.target.value})}/></label>
        {error&&<p role="alert" style={{color:'#a22'}}>{error}</p>}
        <button className="button button-dark" disabled={busy}>{busy?'Please wait…':'Place order & pay securely'}</button>
        <p className="checkout-safe"><ShieldCheck size={15}/> Payment confirmation is verified securely on our server.</p>
      </form>
      <aside className="order-summary"><span className="eyebrow">YOUR ORDER</span>{lines.map(line=><div className="summary-row" key={line.productId}><span>{line.product!.name} × {line.quantity}</span><strong>{formatPrice(line.unitPrice*line.quantity)}</strong></div>)}<div className="summary-row"><span>Total</span><strong>{formatPrice(total)}</strong></div><p className="shipping-note">Delivery fee is not included unless shown at checkout. We will confirm delivery availability for your PIN code.</p></aside>
    </div>
  </main>;
}
