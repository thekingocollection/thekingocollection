'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowLeft, PackagePlus, Pencil, ShieldAlert, Trash2 } from 'lucide-react';
import { useStore, type OrderStatus } from '@/components/store-provider';
import { formatPrice, type Product } from '@/lib/catalog';

const blankProduct = { name: '', category: 'Keepsakes', price: 0, description: '', image: '', personalization: false };

export default function AdminPage() {
  const { products, setProducts, orders, updateOrderStatus, ready } = useStore();
  const [form, setForm] = useState(blankProduct);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const draftOrders = useMemo(() => orders, [orders]);

  function saveProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const slug = form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const id = editingId ?? `${slug}-${Date.now().toString(36)}`;
    const product: Product = { ...form, id, slug, price: Number(form.price), image: form.image || 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1000&q=85' };
    setProducts((current: Product[]) => editingId ? current.map(item => item.id === editingId ? product : item) : [product, ...current]);
    setForm(blankProduct); setEditingId(null); setSaved(true); window.setTimeout(() => setSaved(false), 2500);
  }
  function editProduct(product: Product) {
    setEditingId(product.id);
    setForm({ name: product.name, category: product.category, price: product.price, description: product.description, image: product.image, personalization: product.personalization });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function deleteProduct(id: string) {
    if (window.confirm('Remove this product from this browser’s catalog?')) setProducts((current: Product[]) => current.filter(item => item.id !== id));
  }

  if (!ready) return <main className="page-shell"><p>Loading this browser's store data…</p></main>;
  return <main className="page-shell admin-page">
    <Link href="/" className="back-link"><ArrowLeft size={15} /> Back to storefront</Link>
    <div className="page-title"><span className="eyebrow">STORE TOOLS</span><h1>Studio <em>admin.</em></h1><p className="admin-intro">Manage the products and enquiry drafts saved in this browser.</p></div>
    <div className="admin-warning"><ShieldAlert size={20} /><div><strong>Browser-only demo — not secure for live business use.</strong><p>There is no sign-in, server database, or shared customer data. Anyone who can access this page can edit this browser’s catalog. Do not store sensitive customer information here.</p></div></div>
    <section className="admin-section"><div className="admin-section-title"><div><span className="eyebrow">CATALOG</span><h2>{editingId ? 'Edit a gift' : 'Add a gift'}</h2></div>{saved && <span className="saved-label">Saved in this browser</span>}</div>
      <form className="admin-form" onSubmit={saveProduct}><label>Product name<input required value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} /></label><label>Category<input required value={form.category} onChange={event => setForm({ ...form, category: event.target.value })} placeholder="e.g. Keepsakes" /></label><label>Price (INR)<input type="number" min="1" required value={form.price || ''} onChange={event => setForm({ ...form, price: Number(event.target.value) })} /></label><label>Image URL<input type="url" value={form.image} onChange={event => setForm({ ...form, image: event.target.value })} placeholder="https://…" /></label><label className="form-wide">Description<textarea required rows={3} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} /></label><label className="checkbox-field"><input type="checkbox" checked={form.personalization} onChange={event => setForm({ ...form, personalization: event.target.checked })} /> Personalization option</label><div className="form-actions"><button className="button button-dark" type="submit">{editingId ? <Pencil size={15} /> : <PackagePlus size={15} />}{editingId ? 'Save changes' : 'Add product'}</button>{editingId && <button className="button button-outline" type="button" onClick={() => { setEditingId(null); setForm(blankProduct); }}>Cancel</button>}</div></form>
      <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Actions</th></tr></thead><tbody>{products.map(product => <tr key={product.id}><td>{product.name}</td><td>{product.category}</td><td>{formatPrice(product.price)}</td><td className="table-actions"><button onClick={() => editProduct(product)} aria-label={`Edit ${product.name}`}><Pencil size={15} /></button><button onClick={() => deleteProduct(product.id)} aria-label={`Delete ${product.name}`}><Trash2 size={15} /></button></td></tr>)}</tbody></table></div>
    </section>
    <section className="admin-section"><div className="admin-section-title"><div><span className="eyebrow">WHATSAPP ENQUIRY DRAFTS</span><h2>Order enquiries <span className="count-badge">{draftOrders.length}</span></h2></div></div>
      {draftOrders.length ? <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Reference</th><th>Created</th><th>Items</th><th>Estimate</th><th>Status</th></tr></thead><tbody>{draftOrders.map(order => <tr key={order.id}><td>{order.id}</td><td>{new Date(order.createdAt).toLocaleDateString()}</td><td>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td><td>{formatPrice(order.total)}</td><td><select className="status-select" value={order.status} onChange={event => updateOrderStatus(order.id, event.target.value as OrderStatus)}><option>Draft</option><option>Confirmed</option><option>In progress</option><option>Shipped</option><option>Completed</option><option>Cancelled</option></select></td></tr>)}</tbody></table></div> : <div className="admin-empty">No order enquiries are saved in this browser yet.</div>}
    </section>
    <p className="admin-data-note">Changes are stored only in this browser’s local storage and are not backed up or visible to other customers or devices.</p>
  </main>;
}
