'use client';
import {useEffect} from 'react';
export function AffiliateClickTracker(){useEffect(()=>{const code=new URLSearchParams(window.location.search).get('ref');if(code)fetch('/api/affiliate/click',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code})}).catch(()=>{});},[]);return null;}
