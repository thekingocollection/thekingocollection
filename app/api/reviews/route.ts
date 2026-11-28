import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase/server';
export const runtime = 'nodejs';
export async function GET(){
 try{const {data,error}=await getSupabaseAdmin().from('reviews').select('id,customer_name,rating,review_text,created_at').eq('approved',true).order('created_at',{ascending:false}).limit(30);if(error)throw error;return NextResponse.json({reviews:data||[]});}
 catch(error){console.error('Reviews load failed',error);return NextResponse.json({reviews:[],unavailable:true});}
}
export async function POST(request:NextRequest){
 try{const body=await request.json();const name=String(body.name??'').trim().slice(0,80),text=String(body.review??'').trim().slice(0,1000),rating=Number(body.rating);if(!name||text.length<8||!Number.isInteger(rating)||rating<1||rating>5)return NextResponse.json({error:'Enter your name, a review of at least 8 characters and a 1–5 star rating.'},{status:400});const {error}=await getSupabaseAdmin().from('reviews').insert({customer_name:name,review_text:text,rating,approved:false});if(error)throw error;return NextResponse.json({success:true,message:'Thank you. Your review will appear after approval.'},{status:201});}
 catch(error){console.error('Review submit failed',error);return NextResponse.json({error:'Reviews are temporarily unavailable.'},{status:503});}
}
