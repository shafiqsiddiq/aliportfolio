import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import WritingModal from './WritingModal';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';

export default function Writing() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const openArticle = (id) => {
    const article = portfolioData.articles.find(a => a.id === id);
    if (article) {
      setSelectedArticle(article);
    }
  };

  const readingTimes = {
    'field-findings-to-action': '4 min read',
    'verifiable-benchmarks': '5 min read'
  };

  return (
    <>
      <section className="section writing" id="writing">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">MEAL writing</p>
            <div>
              <h2>Notes on making evidence useful.</h2>
              <p className="writing-lead">
                Practical reflections on monitoring, evaluation and learning, drawn from the questions that arise in everyday programme field oversight.
              </p>
            </div>
          </div>

          <div className="writing-grid">
            {portfolioData.articles.map((article) => (
              <article className="writing-card card-hover" key={article.id}>
                <div className="writing-card-header">
                  <span className="writing-label">
                    {article.noteNum} · {article.topic}
                  </span>
                  <div className="reading-time-pill">
                    <Clock size={12} />
                    <span>{readingTimes[article.id] || '4 min read'}</span>
                  </div>
                </div>

                <h3>{article.title}</h3>
                <p>{article.subtitle}</p>

                <div className="writing-card-bottom">
                  <button 
                    className="writing-link-btn"
                    onClick={() => openArticle(article.id)}
                    aria-label={`Read full note: ${article.title}`}
                  >
                    <span>Read full practice note</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="writing-cta-row">
            <button 
              className="writing-all-btn"
              onClick={() => openArticle(portfolioData.articles[0].id)}
            >
              <BookOpen size={16} /> Explore practice note series
            </button>
          </div>
        </div>
      </section>

      {selectedArticle && (
        <WritingModal 
          article={selectedArticle} 
          onClose={() => setSelectedArticle(null)} 
        />
      )}
    </>
  );
}
