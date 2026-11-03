import React, { useEffect, useState, useRef } from 'react';
import { X, ArrowLeft, Mail, BookOpen, ArrowUp, Share2, Check } from 'lucide-react';

export default function WritingModal({ article, onClose }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [fontSize, setFontSize] = useState(18); // default font size in px
  const [copiedLink, setCopiedLink] = useState(false);
  const scrollAreaRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const handleScroll = () => {
    if (scrollAreaRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollAreaRef.current;
      const totalScroll = scrollHeight - clientHeight;
      if (totalScroll > 0) {
        setScrollProgress((scrollTop / totalScroll) * 100);
      }
    }
  };

  const scrollToTop = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const copyArticleLink = () => {
    navigator.clipboard.writeText(window.location.origin + '#writing');
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  if (!article) return null;

  return (
    <div className="article-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="article-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Sticky Header with Reading Progress */}
        <div className="article-modal-sticky-header">
          <div className="modal-header-left">
            <button className="article-back-btn" onClick={onClose}>
              <ArrowLeft size={16} /> Back to Overview
            </button>
            <span className="modal-topic-badge">{article.noteNum}</span>
          </div>

          <div className="modal-header-actions">
            {/* Font size controls */}
            <div className="font-controls">
              <button 
                className="font-btn" 
                onClick={() => setFontSize(prev => Math.max(15, prev - 1))}
                title="Decrease font size"
                aria-label="Decrease font size"
              >
                A-
              </button>
              <button 
                className="font-btn" 
                onClick={() => setFontSize(prev => Math.min(22, prev + 1))}
                title="Increase font size"
                aria-label="Increase font size"
              >
                A+
              </button>
            </div>

            <button 
              className="modal-tool-btn" 
              onClick={copyArticleLink}
              title="Copy link"
              aria-label="Copy link"
            >
              {copiedLink ? <Check size={16} className="text-teal" /> : <Share2 size={16} />}
            </button>

            <button className="article-close-btn" onClick={onClose} aria-label="Close article">
              <X size={20} />
            </button>
          </div>

          {/* Reading Progress Line */}
          <div className="modal-progress-bar-bg">
            <div 
              className="modal-progress-bar-fill" 
              style={{ width: `${scrollProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Dedicated Internal Scroll Area with Styled Scroller */}
        <div 
          className="article-modal-scroll-area custom-modal-scroller" 
          ref={scrollAreaRef}
          onScroll={handleScroll}
        >
          <section className="modal-page-hero">
            <div className="modal-inner">
              <p className="overline">{article.noteNum} · {article.topic} · Ali Nawab Khan</p>
              <h1>{article.title}.</h1>
              <p className="modal-subtitle">{article.subtitle}</p>
            </div>
          </section>

          <article 
            className="article-wrap article-body" 
            style={{ fontSize: `${fontSize}px` }}
          >
            <p className="standfirst">{article.lead}</p>

            {article.sections.map((sec, idx) => (
              <div key={idx} className="article-section-block">
                <h2>{sec.heading}</h2>
                {sec.content.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
                {sec.callout && (
                  <div className="article-callout">{sec.callout}</div>
                )}
              </div>
            ))}

            <div className="article-footer">
              <button className="article-back-link" onClick={onClose}>
                <ArrowLeft size={14} /> Back to all writing
              </button>
              
              <div className="article-footer-right">
                <button className="modal-scroll-top-btn" onClick={scrollToTop}>
                  <ArrowUp size={14} /> Top
                </button>
                <a 
                  className="article-discuss-link" 
                  href={`mailto:alinawabkhan404@gmail.com?subject=${encodeURIComponent(`Discussion on ${article.title}`)}`}
                >
                  <Mail size={15} /> Discuss this note with Ali
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
