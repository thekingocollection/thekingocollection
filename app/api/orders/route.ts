import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
export const runtime = 'nodejs';
const sizeExtras:Record<string,number>={Standard:0,'5 inch':0,'8 inch':0,'10 inch':100,'12 inch':250};
export async function POST(request:NextRequest){
 try{
  const body=await request.json();const {customerName,phone,address,pincode,city,state,note,items}=body??{}; const referralCode=request.cookies.get('tkc_ref')?.value||'';
  if(!customerName||!/^\d{10}$/.test(String(phone??''))||!address||!/^\d{6}$/.test(String(pincode??''))||!Array.isArray(items)||!items.length||items.length>30)return NextResponse.json({error:'Please provide valid customer, delivery and item details.'},{status:400});
  const supabase=getSupabaseAdmin();const ids=[...new Set(items.map((x:any)=>String(x.productId||'')).filter(Boolean))];
  const {data:products,error:productError}=await supabase.from('products').select('id,name,price,cost_price,active,personalization').in('id',ids);
  if(productError)throw productError;if(!products||products.length!==ids.length||products.some((p:any)=>!p.active))return NextResponse.json({error:'One or more products are unavailable.'},{status:400});
  const normalized=items.map((item:any)=>{const p=products.find((x:any)=>x.id===item.productId);if(!p)throw new Error('Product not found.');const quantity=Math.max(1,Math.min(20,Math.floor(Number(item.quantity)||1)));let detail:any={};try{detail=typeof item.personalization==='string'?JSON.parse(item.personalization||'{}'):(item.personalization||{});}catch{detail={instructions:String(item.personalization||'').slice(0,500)};}
   const size=String(detail.size||'Standard');if(!Object.prototype.hasOwnProperty.call(sizeExtras,size))throw new Error('Please select a valid product size.');
   const giftWrap=Boolean(detail.giftWrap);const unitPrice=Number(p.price)+sizeExtras[size]+(giftWrap?99:0);const unitCost=Number(p.cost_price||0);
   return {product_id:p.id,name:p.name,unit_price:unitPrice,unit_cost:unitCost,quantity,personalization:JSON.stringify({...detail,photoUrl:String(detail.photoUrl||'').slice(0,1000),name:String(detail.name||'').slice(0,100),message:String(detail.message||'').slice(0,180),instructions:String(detail.instructions||'').slice(0,500)})};
  });
  const total=normalized.reduce((sum:number,x:any)=>sum+x.unit_price*x.quantity,0); let affiliate:any=null; if(referralCode){const {data}=await supabase.from('affiliates').select('id,affiliate_code,phone,commission_rate,status').eq('affiliate_code',referralCode).eq('status','active').maybeSingle();if(data&&data.phone!==String(phone))affiliate=data;}
  const {data,error}=await supabase.from('orders').insert({customer_name:String(customerName).slice(0,120),phone:String(phone),address:String(address).slice(0,500),pincode:String(pincode),city:String(city??'').slice(0,100),state:String(state??'').slice(0,100),customer_note:String(note??'').slice(0,1000),items:normalized,total_amount:total,affiliate_id:affiliate?.id||null,affiliate_code:affiliate?.affiliate_code||null,affiliate_commission_rate:affiliate?Number(affiliate.commission_rate):null,affiliate_commission_amount:affiliate?Number((total*Number(affiliate.commission_rate)/100).toFixed(2)):null,payment_status:'pending',order_status:'payment_pending'}).select('id,total_amount').single();
  if(error)throw error;return NextResponse.json({orderId:data.id,amount:data.total_amount,currency:'INR'},{status:201});
 }catch(error){console.error('Create order failed',error);return NextResponse.json({error:error instanceof Error?error.message:'Unable to create order. Check server configuration and try again.'},{status:400});}
}
