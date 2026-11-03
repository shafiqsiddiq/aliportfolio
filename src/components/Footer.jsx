import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer>
      <div className="container footer-grid">
        <b>Ali Nawab Khan</b>
        <span>MEAL &amp; Programme Evaluation · Lahore, Pakistan</span>
        <a href="#top" onClick={scrollToTop} className="back-to-top-link">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
