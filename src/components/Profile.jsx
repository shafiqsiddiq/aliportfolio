import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Target, Search, FileCheck, RefreshCw, Award, ArrowRight } from 'lucide-react';

export default function Profile() {
  const pillars = [
    {
      icon: Search,
      title: "Field Observations",
      desc: "Direct on-ground checks that cross-validate physical reality against reported numbers."
    },
    {
      icon: FileCheck,
      title: "Document & Data Verification",
      desc: "Auditing registers, electronic logs, and telephone survey samples for completeness."
    },
    {
      icon: Target,
      title: "Beneficiary Perspectives",
      desc: "Engaging directly with targeted families to verify dignified, timely service delivery."
    },
    {
      icon: RefreshCw,
      title: "Actionable Learning Loop",
      desc: "Translating monitoring gaps into concrete corrective assignments with tracked outcomes."
    }
  ];

  return (
    <section className="section profile-section" id="profile">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Professional profile</p>
          <h2>MEAL systems that make performance measurable and learning actionable.</h2>
        </div>

        <div className="profile-main-grid">
          <div className="profile-text-col">
            <p className="intro-copy">
              {portfolioData.personal.bioDetail}
            </p>

            {/* 4 Pillars of Ali's MEAL Methodology */}
            <div className="pillars-grid">
              {pillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div className="pillar-card" key={idx}>
                    <div className="pillar-icon-box">
                      <IconComponent size={20} />
                    </div>
                    <div>
                      <h4 className="pillar-title">{item.title}</h4>
                      <p className="pillar-desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="profile-aside-card">
            <div className="profile-aside-photo-wrap">
              <img 
                src="/ali-nawab-khan.jpg" 
                alt="Ali Nawab Khan" 
                className="profile-aside-img"
              />
              <div className="profile-aside-badge">
                <Award size={16} />
                <span>MEAL Leadership</span>
              </div>
            </div>

            <div className="profile-aside-content">
              <b>My MEAL Approach</b>
              <p>{portfolioData.personal.approach}</p>
              
              <div className="profile-aside-metrics">
                <div>
                  <strong>8</strong>
                  <span>Programmes Formatted</span>
                </div>
                <div>
                  <strong>100%</strong>
                  <span>Accountability Focus</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
