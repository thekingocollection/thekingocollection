'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useStore } from '@/components/store-provider';
import { categories, formatPrice } from '@/lib/catalog';

export function Storefront() {
  const { products, addToCart } = useStore();
  const [activeCategory, setActiveCategory] = useState('All gifts');
  const [sort, setSort] = useState('featured');
  const filtered = useMemo(() => {
    const list = activeCategory === 'All gifts' ? [...products] : products.filter(item => activeCategory === 'Personalized' ? item.personalization : item.category === activeCategory);
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, activeCategory, sort]);

  return (
    <section className="shop-section" id="shop">
      <div className="section-heading"><div><span className="eyebrow">THE GIFT EDIT</span><h2>Find their <em>something.</em></h2></div><p>Thoughtful little things, made to mean a lot.</p></div>
      <div className="shop-controls"><div className="category-list" aria-label="Filter by category">{categories.map(category => <button key={category} className={activeCategory === category ? 'category-chip selected' : 'category-chip'} onClick={() => setActiveCategory(category)}>{category}</button>)}</div><label className="sort-control"><SlidersHorizontal size={15} /><span className="sr-only">Sort products</span><select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
      {filtered.length ? <div className="product-grid">{filtered.map((product, index) => <article className="product-card" key={product.id}>
        <div className="product-photo-wrap"><Link href={`/products/${product.slug}`} className="product-photo"><img src={product.image} alt={product.name} loading={index > 3 ? 'lazy' : 'eager'} /></Link>{product.tag && <span className="product-tag">{product.tag}</span>}<button className="quick-add" onClick={() => addToCart(product.id)} aria-label={`Add ${product.name} to bag`}><span>+</span><span className="quick-add-label">Quick add</span></button></div>
        <div className="product-info"><div><Link href={`/products/${product.slug}`} className="product-name">{product.name}</Link><span className="product-category">{product.category}{product.personalization ? ' · PERSONALIZABLE' : ''}</span></div><span className="product-price">{formatPrice(product.price)}</span></div>
      </article>)}</div> : <div className="empty-category"><Sparkles size={22} /><p>No gifts in this category just yet.</p><button className="text-link" onClick={() => setActiveCategory('All gifts')}>See all gifts <ArrowRight size={15} /></button></div>}
      <a className="scroll-hint" href="#our-story"><ArrowDown size={14} /> A little more about us</a>
    </section>
  );
}
