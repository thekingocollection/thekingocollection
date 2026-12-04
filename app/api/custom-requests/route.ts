import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
export const runtime='nodejs';
export async function POST(request:NextRequest){
 try{
  const b=await request.json();const name=String(b.customer_name||'').trim(),phone=String(b.phone||'').replace(/\D/g,''),gift=String(b.gift_type||'').trim(),details=String(b.personalization_details||'').trim();
  if(name.length<2||name.length>120||!/^\d{10}$/.test(phone)||gift.length<2||gift.length>160||details.length<5||details.length>1500)return NextResponse.json({error:'Please provide your name, valid 10-digit mobile, gift idea and customization details.'},{status:400});
  const email=String(b.email||'').trim();if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:'Enter a valid email address.'},{status:400});
  const date=String(b.required_by||'');if(date&&!/^\d{4}-\d{2}-\d{2}$/.test(date))return NextResponse.json({error:'Invalid required-by date.'},{status:400});
  const image=String(b.reference_image_url||'');if(image&&!image.startsWith('https://'))return NextResponse.json({error:'Invalid reference image.'},{status:400});
  const {data,error}=await getSupabaseAdmin().from('custom_gift_requests').insert({customer_name:name,phone,email,occasion:String(b.occasion||'').slice(0,100),gift_type:gift,budget:String(b.budget||'').slice(0,40),required_by:date||null,personalization_details:details,reference_image_url:image}).select('id').single();
  if(error)throw error;return NextResponse.json({success:true,requestId:data.id},{status:201});
 }catch(e){console.error('Custom gift request failed',e);return NextResponse.json({error:'Unable to save your request. Please try again or contact TKC on WhatsApp.'},{status:500});}
}
