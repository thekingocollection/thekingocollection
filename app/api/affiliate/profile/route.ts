import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getSupabaseAdmin } from '@/lib/supabase/server';
export const runtime = 'nodejs';
async function currentUser(request:NextRequest){
 const token=request.headers.get('authorization')?.match(/^Bearer\\s+(.+)$/i)?.[1]; if(!token)return null;
 const client=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{auth:{persistSession:false}});
 const {data,error}=await client.auth.getUser(token); return error?null:data.user;
}
export async function GET(request:NextRequest){
 const user=await currentUser(request);if(!user)return NextResponse.json({error:'Please sign in.'},{status:401});
 const db=getSupabaseAdmin();const {data:profile,error}=await db.from('affiliates').select('id,affiliate_code,full_name,email,phone,upi_id,commission_rate,status,total_clicks,created_at').eq('user_id',user.id).maybeSingle();
 if(error)return NextResponse.json({error:'Unable to load affiliate profile.'},{status:500});
 if(!profile)return NextResponse.json({profile:null,commissions:[]});
 const {data:commissions}=await db.from('affiliate_commissions').select('id,order_amount,commission_rate,commission_amount,status,created_at').eq('affiliate_id',profile.id).order('created_at',{ascending:false}).limit(100);
 return NextResponse.json({profile,commissions:commissions||[]});
}
export async function POST(request:NextRequest){
 const user=await currentUser(request);if(!user)return NextResponse.json({error:'Please sign in.'},{status:401});
 try{const b=await request.json();const full_name=String(b.full_name||'').trim().slice(0,100),phone=String(b.phone||'').replace(/\\D/g,'').slice(-10),upi_id=String(b.upi_id||'').trim().slice(0,100);
 if(full_name.length<2||phone.length!==10)return NextResponse.json({error:'Enter your name and valid 10-digit mobile number.'},{status:400});
 const db=getSupabaseAdmin();const {data:existing}=await db.from('affiliates').select('id').eq('user_id',user.id).maybeSingle();if(existing)return NextResponse.json({error:'Affiliate application already exists.'},{status:409});
 const code='TKC'+Math.random().toString(36).slice(2,8).toUpperCase();
 const {data,error}=await db.from('affiliates').insert({user_id:user.id,affiliate_code:code,full_name,email:user.email||'',phone,upi_id,status:'pending'}).select('id,affiliate_code,full_name,email,phone,upi_id,commission_rate,status,total_clicks,created_at').single();
 if(error)throw error;return NextResponse.json({profile:data},{status:201});
 }catch(e){console.error(e);return NextResponse.json({error:'Unable to submit affiliate application.'},{status:500});}
}
