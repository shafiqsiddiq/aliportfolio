import { useEffect } from 'react';

const TARGETS = [
  '.section-head', '.proof-item', '.pillar-card', '.profile-aside-card',
  '.work-card-rich', '.expertise-card', '.programme-card', '.writing-card',
  '.edu-item', '.timeline-item', '.credentials-card',
  '.contact-method-item', '.contact-form-card',
].join(',');

export default function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = [...document.querySelectorAll(TARGETS)];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.matches(TARGETS));
      el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 5) * 80}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });

    return () => io.disconnect();
  }, []);
}
