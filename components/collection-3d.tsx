'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useStore } from '@/components/store-provider';

const pieces = [
  {
    title: 'Embroidery hoops',
    note: 'Names stitched with meaning',
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85',
    className: 'piece-hoop',
    x: -108,
    y: 12,
    z: 38,
    rotate: -10,
  },
  {
    title: 'Photo keepsakes',
    note: 'Moments worth keeping',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=85',
    className: 'piece-frame',
    x: 96,
    y: -34,
    z: 82,
    rotate: 9,
  },
  {
    title: 'Wedding gifts',
    note: 'Made for your forever',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
    className: 'piece-wedding',
    x: -8,
    y: 100,
    z: 116,
    rotate: -3,
  },
];

export function Collection3D() {
  const { products } = useStore();
  const stageRef = useRef<HTMLDivElement>(null);

  const displayPieces = useMemo(() => {
    const live = products.filter(product => product.image).slice(0, 3);
    if (!live.length) return pieces;
    return live.map((product, index) => ({
      title: product.name,
      note: product.personalization ? 'Customize available' : product.category,
      image: product.image,
      className: ['piece-hoop', 'piece-frame', 'piece-wedding'][index],
      x: [-108, 96, -8][index], y: [12, -34, 100][index], z: [38, 82, 116][index], rotate: [-10, 9, -3][index],
    }));
  }, [products]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      stage.style.setProperty('--scroll-progress', '0.5');
      stage.classList.add('is-in-view');
      return;
    }
    const reveal = new IntersectionObserver(([entry]) => stage.classList.toggle('is-in-view', entry.isIntersecting), { threshold: 0.2 });
    reveal.observe(stage);
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty('--pointer-x', (x * 7).toFixed(2) + 'deg');
      stage.style.setProperty('--pointer-y', (y * -6).toFixed(2) + 'deg');
    };
    const onPointerLeave = () => { stage.style.setProperty('--pointer-x', '0deg'); stage.style.setProperty('--pointer-y', '0deg'); };
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = stage.getBoundingClientRect();
        const travel = window.innerHeight + rect.height;
        const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / travel));
        stage.style.setProperty('--scroll-progress', progress.toFixed(3));
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      reveal.disconnect();
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <div className="collection-3d" ref={stageRef} aria-label="Explore The Kingo Collection">
      <div className="collection-3d-glow" aria-hidden="true" />
      <div className="tkc-giftbox-wrap" aria-hidden="true">
        <div className="tkc-giftbox-aura" />
        <div className="tkc-giftbox">
          <div className="tkc-giftbox-base"><span className="tkc-giftbox-ribbon-v"/><span className="tkc-giftbox-ribbon-h"/><span className="tkc-giftbox-bow">✳</span></div>
          <div className="tkc-giftbox-lid"><span className="tkc-giftbox-lid-ribbon"/></div>
        </div>
        <span className="tkc-giftbox-particle tkc-giftbox-p1">✦</span><span className="tkc-giftbox-particle tkc-giftbox-p2">✧</span><span className="tkc-giftbox-particle tkc-giftbox-p3">✦</span><span className="tkc-giftbox-particle tkc-giftbox-p4">✧</span>
      </div>
      <div className="collection-3d-orbit collection-3d-orbit-one" aria-hidden="true" />
      <div className="collection-3d-orbit collection-3d-orbit-two" aria-hidden="true" />
      <div className="collection-3d-cards">
        {displayPieces.map((piece, index) => (
          <article
            className={`collection-3d-card ${piece.className}`}
            key={piece.title}
            style={{
              '--piece-x': `${piece.x}px`,
              '--piece-y': `${piece.y}px`,
              '--piece-z': `${piece.z}px`,
              '--piece-rotate': `${piece.rotate}deg`,
              '--piece-order': index,
            } as React.CSSProperties}
          >
            <img src={piece.image} alt={piece.title} loading={index === 0 ? 'eager' : 'lazy'} />
            <div className="collection-3d-card-caption">
              <strong>{piece.title}</strong>
              <span>{piece.note}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="collection-3d-seal" aria-hidden="true">
        <span>TKC</span>
        <small>MADE WITH LOVE</small>
      </div>
      <p className="collection-3d-footnote">A COLLECTION OF THOUGHTFUL LITTLE THINGS</p>
    </div>
  );
}
