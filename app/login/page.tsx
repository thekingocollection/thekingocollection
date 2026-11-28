'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSupabaseBrowser } from '@/lib/supabase/client';

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('+91');
  const [otp, setOtp] = useState('');
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      const supabase = getSupabaseBrowser();
      if (!sent) {
        const { error } = await supabase.auth.signInWithOtp({ phone });
        if (error) throw error;
        setSent(true); setMessage('OTP sent. Check your SMS.');
      } else {
        const { error } = await supabase.auth.verifyOtp({ phone, token: otp, type: 'sms' });
        if (error) throw error;
        router.push('/account');
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to continue.'); }
    finally { setBusy(false); }
  }
  return <main className="page-shell" style={{maxWidth:520,minHeight:'65vh',paddingTop:72}}>
    <span className="eyebrow">THE KINGO COLLECTION</span><h1 style={{fontFamily:'Georgia,serif'}}>Your account.</h1>
    <p>Sign in with your mobile number to access your account and orders.</p>
    <form onSubmit={submit} className="admin-form">
      <label>Mobile number (with country code)<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+919876543210" required disabled={sent} /></label>
      {sent && <label>6-digit OTP<input inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={e=>setOtp(e.target.value)} minLength={6} maxLength={6} required /></label>}
      <button className="button button-dark" disabled={busy}>{busy?'Please wait…':sent?'Verify OTP':'Send OTP'}</button>
      {message && <p role="status">{message}</p>}
      {sent && <button type="button" className="text-link" onClick={()=>{setSent(false);setOtp('');setMessage('');}}>Change number</button>}
    </form>
    <p style={{fontSize:13,opacity:.7}}>OTP delivery requires Phone Auth and an SMS provider configured in Supabase.</p>
  </main>;
}
