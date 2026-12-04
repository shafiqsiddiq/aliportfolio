import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

// Reading-progress bar + back-to-top button
export default function ScrollUI() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a
        href="#top"
        className={`back-to-top ${progress > 0.12 ? 'visible' : ''}`}
        aria-label="Back to top"
        tabIndex={progress > 0.12 ? 0 : -1}
      >
        <ArrowUp size={18} />
      </a>
    </>
  );
}
