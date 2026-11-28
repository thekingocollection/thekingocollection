import { Heart, Instagram, MapPin, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { Storefront } from '@/components/storefront';

export default function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> MADE WITH MEANING</span>
            <h1>Little things.<br /><em>Lasting</em> memories.</h1>
            <p>Handmade keepsakes and thoughtful gifts, with customization available for your special moments.</p>
            <a className="button button-dark" href="#shop">Explore the collection <span aria-hidden="true">↗</span></a>
            <div className="hero-note"><Heart size={15} strokeWidth={1.5} /> Made slowly, gifted wholeheartedly</div>
          </div>
          <div className="hero-art" role="img" aria-label="A thoughtful gift wrapped with a golden ribbon">
            <div className="hero-image" />
            <div className="hero-stamp"><span>THE ART<br />OF GIVING</span><span className="stamp-star">✳</span></div>
            <div className="hero-caption">A LITTLE JOY, WRAPPED BY HAND</div>
          </div>
          <div className="hero-side-label">THE KINGO COLLECTION — EST. WITH LOVE</div>
        </section>

        <section className="promise-strip" aria-label="Our promises">
          <span>✳ HANDMADE WITH CARE</span><span>✳ CUSTOMIZE AVAILABLE</span><span>✳ MADE TO BE REMEMBERED</span>
        </section>

        <Storefront />

        <section className="story-section" id="our-story">
          <div className="story-image" role="img" aria-label="Handcrafted floral keepsake" />
          <div className="story-copy">
            <span className="eyebrow">A NOTE FROM OUR LITTLE STUDIO</span>
            <h2>More than a gift.<br /><em>A feeling.</em></h2>
            <p>We believe the best presents say, “I thought of you.” Each piece in our collection is made to bring a little more meaning to birthdays, milestones, and ordinary Tuesdays.</p>
            <a className="text-link" href="#shop">Find their something special <span>→</span></a>
          </div>
        </section>

        <section className="closing-cta">
          <span className="eyebrow">MADE FOR YOUR MOMENT</span>
          <h2>Make it <em>theirs.</em></h2>
          <p>Tell us the name, date, or little detail that makes it personal.</p>
          <a className="button button-dark" href="#shop">Shop personalized gifts <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-mark">K</span><span>THE KINGO COLLECTION<small>THOUGHTFUL GIFTS, MADE PERSONAL</small></span></div>
        <p>Made with care, for the ones you love.</p>
        <div className="footer-links"><a href="mailto:thekingocollection@gmail.com"><MessageCircle size={16} /> Contact</a><a href="https://www.instagram.com/thekingocollection/" target="_blank" rel="noreferrer"><Instagram size={16} /> Instagram</a><a href="https://wa.me/918260240499" target="_blank" rel="noreferrer"><MessageCircle size={15} /> WhatsApp</a></div>
        <div className="copyright">© {new Date().getFullYear()} The Kingo Collection. All rights reserved. <Link href="/admin">Store admin</Link></div>
      </footer>
    </>
  );
}
