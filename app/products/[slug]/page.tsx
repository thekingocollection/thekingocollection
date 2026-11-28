'use client';

import { ChangeEvent, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Check, Heart, MessageCircle, Upload, X } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { formatPrice } from '@/lib/catalog';

export default function ProductPage() {
  const params = useParams<{ slug: string }>();
  const { products, addToCart } = useStore();
  const product = products.find(item => item.slug === params.slug);
  const [details, setDetails] = useState({ name: '', date: '', color: '', size: '', instructions: '' });
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [added, setAdded] = useState(false);

  async function uploadPhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/customization-upload', { method: 'POST', body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Photo upload failed.');
      setPhotoUrl(result.url);
      setPhotoName(file.name);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Photo upload failed.');
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  if (!product) return <main className="page-shell not-found"><span className="eyebrow">A LITTLE DETOUR</span><h1>We couldn't find <em>that gift.</em></h1><p>It may have been moved or is no longer available.</p><Link href="/#shop" className="button button-dark">Back to the collection <span>↗</span></Link></main>;

  const hasCustomDetails = product.personalization || true;
  function addCustomizedProduct() {
    const customization = JSON.stringify({ name: details.name, date: details.date, color: details.color, size: details.size, instructions: details.instructions, photoUrl });
    addToCart(product.id, 1, hasCustomDetails ? customization : '');
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  }

  return <main className="page-shell product-page">
    <Link href="/#shop" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link>
    <div className="detail-layout"><div className="detail-image"><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="eyebrow">{product.category.toUpperCase()} {product.tag ? ` · ${product.tag}` : ''}</span><h1>{product.name.split(' ').slice(0, -1).join(' ')} <em>{product.name.split(' ').slice(-1)}</em></h1><strong className="detail-price">{formatPrice(product.price)}</strong><p className="detail-description">{product.description}</p><div className="detail-perks"><span><Heart size={16} /> Made with care</span><span><MessageCircle size={16} /> Customized for you</span></div>
      <section className="customize-panel">
        <span className="eyebrow">MAKE IT YOURS</span>
        <h2>Customize this gift</h2>
        <p className="customize-help">Add the details you want us to use while making your gift. You can leave any field blank.</p>
        <label className="personalization-field">Name / couple names<input value={details.name} onChange={e => setDetails({ ...details, name: e.target.value })} maxLength={100} placeholder="e.g. Rahul & Priya" /></label>
        <label className="personalization-field">Date / occasion<input value={details.date} onChange={e => setDetails({ ...details, date: e.target.value })} maxLength={60} placeholder="e.g. 14 February 2027" /></label>
        <div className="customize-two-col">
          <label className="personalization-field">Preferred color<input value={details.color} onChange={e => setDetails({ ...details, color: e.target.value })} maxLength={60} placeholder="e.g. Pink and gold" /></label>
          <label className="personalization-field">Size / measurement<input value={details.size} onChange={e => setDetails({ ...details, size: e.target.value })} maxLength={60} placeholder="e.g. 10 inch" /></label>
        </div>
        <label className="personalization-field">Upload reference photo <span>JPG, PNG or WEBP · up to 5 MB · optional</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={uploadPhoto} disabled={uploading}/></label>
        {uploading && <p className="upload-status">Uploading your photo…</p>}
        {photoName && <p className="upload-status"><Check size={14}/> {photoName} uploaded <button type="button" onClick={() => { setPhotoUrl(''); setPhotoName(''); }} aria-label="Remove uploaded photo"><X size={14}/></button></p>}
        {uploadError && <p role="alert" className="upload-error">{uploadError}</p>}
        <label className="personalization-field">Special instructions<textarea rows={3} value={details.instructions} onChange={e => setDetails({ ...details, instructions: e.target.value })} maxLength={500} placeholder="Tell us any design details or special requests…" /></label>
      </section>
      <button className="button button-dark full-button" disabled={uploading} onClick={addCustomizedProduct}>{added ? <><Check size={17} /> Added to your bag</> : <>Add to bag <span>{formatPrice(product.price)}</span></>}</button>
      <p className="detail-fineprint">Your customization details and uploaded reference photo will be attached to your order. Orders are placed directly at checkout.</p>
    </div></div>
  </main>;
}
