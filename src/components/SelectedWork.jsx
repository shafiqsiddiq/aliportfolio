import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, CheckCircle, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function SelectedWork() {
  const [expandedId, setExpandedId] = useState('meal-hub-erp'); // default first expanded

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Programme scale, rigorous verification and usable systems.</h2>
          <p className="section-subhead">
            Real-world case studies demonstrating large-scale monitoring, digital system deployment, and evidence-driven policy interventions.
          </p>
        </div>

        <div className="work-cards-grid">
          {portfolioData.selectedWork.map((project) => (
            <article className="work-card-rich" key={project.id}>
              {/* Image Preview Container */}
              <div className="work-image-container">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="work-card-img"
                  loading="lazy"
                />
                <div className="work-img-overlay"></div>
                <div className="work-pill-badge">
                  {project.number} / {project.category}
                </div>
                <div className="work-date-badge">
                  {project.period}
                </div>
              </div>

              {/* Work Content */}
              <div className="work-card-body">
                <div className="work-org-tag">{project.organization}</div>
                <h3 className="work-card-title">{project.title}</h3>
                <p className="work-card-summary">{project.summary}</p>

                {/* Tags row */}
                <div className="work-tags-wrap">
                  {project.tags.map((tag, tIdx) => (
                    <span className="work-tag-chip" key={tIdx}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Key Highlights Accordion */}
                <div className="work-details-section">
                  <button 
                    className="work-toggle-btn"
                    onClick={() => toggleExpand(project.id)}
                    aria-expanded={expandedId === project.id}
                  >
                    <span>{expandedId === project.id ? 'Hide key achievements' : 'View verified achievements'}</span>
                    {expandedId === project.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>

                  {expandedId === project.id && (
                    <div className="work-achievements-box">
                      <ul className="work-achievements-list">
                        {project.details.map((detail, idx) => (
                          <li key={idx}>
                            <CheckCircle size={15} className="detail-check-icon" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Result Footer */}
                <div className="work-card-result">
                  <div className="result-kicker">Core Outcome</div>
                  <strong className="result-title">{project.subtitle}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
