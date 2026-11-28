'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowser } from '@/lib/supabase/client';

type Order = { id:string; created_at:string; total_amount:number; payment_status:string; order_status:string; tracking_courier?:string; tracking_number?:string; tracking_url?:string };
export default function AccountPage() {
  const router=useRouter(); const [orders,setOrders]=useState<Order[]>([]); const [message,setMessage]=useState('Loading account…');
  useEffect(()=>{(async()=>{try{const supabase=getSupabaseBrowser();const {data:{session}}=await supabase.auth.getSession();if(!session){router.replace('/login');return;}const res=await fetch('/api/account/orders',{headers:{Authorization:'Bearer '+session.access_token}});const json=await res.json();if(!res.ok)throw new Error(json.error);setOrders(json.orders??[]);setMessage('');}catch(e){setMessage(e instanceof Error?e.message:'Unable to load orders.');}})();},[router]);
  async function signOut(){await getSupabaseBrowser().auth.signOut();router.replace('/login');}
  return <main className="page-shell" style={{minHeight:'65vh',paddingTop:60}}><span className="eyebrow">CUSTOMER ACCOUNT</span><h1 style={{fontFamily:'Georgia,serif'}}>Your orders.</h1><button className="button button-outline" onClick={signOut}>Sign out</button>{message&&<p>{message}</p>}<div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Date</th><th>Total</th><th>Payment</th><th>Status</th><th>Tracking</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>{o.id.slice(0,8)}</td><td>{new Date(o.created_at).toLocaleDateString('en-IN')}</td><td>₹{Number(o.total_amount).toLocaleString('en-IN')}</td><td>{o.payment_status}</td><td>{o.order_status}</td><td>{o.tracking_url?<a href={o.tracking_url} target="_blank" rel="noreferrer">{o.tracking_number||'Track'}</a>:o.tracking_number||'—'}</td></tr>)}</tbody></table></div></main>;
}
