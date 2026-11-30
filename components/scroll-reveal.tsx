'use client';

import { useEffect } from 'react';

export function ScrollReveal() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section:not(.hero)'));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sections.forEach(section => section.classList.add('tkc-scroll-reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('tkc-scroll-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return null;
}
