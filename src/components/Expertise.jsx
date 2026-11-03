import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { 
  FileSpreadsheet, 
  SearchCheck, 
  ShieldCheck, 
  Cpu, 
  TrendingUp, 
  Users2,
  GraduationCap,
  Flame,
  Coins,
  Heart,
  Users,
  Droplets,
  HeartHandshake,
  Laptop
} from 'lucide-react';

export default function Expertise() {
  const [filter, setFilter] = useState('ALL');

  const categories = ['ALL', 'Education & Youth', 'Humanitarian & Relief', 'Social Protection', 'Community & Livelihoods'];

  const expertiseIcons = [
    FileSpreadsheet,
    SearchCheck,
    ShieldCheck,
    Cpu,
    TrendingUp,
    Users2
  ];

  const programmeIcons = {
    edu: GraduationCap,
    disaster: Flame,
    microfinance: Coins,
    'orphan-care': Heart,
    'orphan-family': Users,
    wash: Droplets,
    community: HeartHandshake,
    'it-skills': Laptop
  };

  const filteredProgrammes = filter === 'ALL' 
    ? portfolioData.programmes 
    : portfolioData.programmes.filter(p => p.category === filter);

  return (
    <section className="section expertise-section" id="expertise">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Areas of expertise</p>
          <h2>MEAL methods applied across diverse programmes.</h2>
          <p className="section-subhead">
            Methodological rigor blended with practical fieldwork to produce evidence decision-makers can trust.
          </p>
        </div>

        {/* 6 Core Areas */}
        <div className="expertise-grid">
          {portfolioData.expertise.map((item, idx) => {
            const IconComponent = expertiseIcons[idx] || SearchCheck;
            return (
              <article className="expertise-card card-hover" key={item.index}>
                <div className="expertise-card-top">
                  <span className="index">{item.index}</span>
                  <div className="expertise-icon-badge">
                    <IconComponent size={20} />
                  </div>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            );
          })}
        </div>

        {/* 8 Programmes Section */}
        <div className="programme-heading">
          <div>
            <h3>Programme experience</h3>
            <p>Monitoring, assessment and quality assurance across eight areas</p>
          </div>
          <div className="programme-filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat === 'ALL' ? 'All Areas (8)' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="programme-grid">
          {filteredProgrammes.map((prog) => {
            const ProgIcon = programmeIcons[prog.id] || GraduationCap;
            return (
              <article className="programme-card card-hover" key={prog.id}>
                <div className="programme-card-top">
                  <span className="area-num">{prog.code}</span>
                  <div className="programme-icon-wrap">
                    <ProgIcon size={18} />
                  </div>
                </div>
                <h4>{prog.title}</h4>
                <p>{prog.summary}</p>
                <div className="programme-category-tag">{prog.category}</div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
