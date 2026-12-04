import React, { useEffect, useRef, useState } from 'react';

// Animates the first number in a string (e.g. "~449,000", "449k+") when scrolled into view.
export default function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const match = value.match(/[\d,]+/);
  const target = match ? Number(match[0].replace(/,/g, '')) : 0;
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        setCurrent(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);

  if (!match || current === null) return <span ref={ref}>{value}</span>;
  const shown = match[0].includes(',') ? current.toLocaleString('en-US') : String(current);
  return <span ref={ref}>{value.replace(match[0], shown)}</span>;
}
