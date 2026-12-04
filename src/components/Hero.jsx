import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Award, 
  ArrowRight, 
  Sparkles, 
  Layers, 
  Database, 
  ChevronRight,
  TrendingUp,
  MapPin,
  Mail
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CredentialTicker from './CredentialTicker';
import CountUp from './CountUp';

export default function Hero() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-cycle through the 4 evidence process steps every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % portfolioData.process.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero hero-redesigned" id="top" aria-labelledby="hero-title">
      {/* Background with Ambient Glow & Ali's Portrait Backdrop */}
      <div className="hero-bg-backdrop" aria-hidden="true">
        <div className="hero-bg-image" style={{ backgroundImage: `url('/ali-nawab-khan.jpg')` }}></div>
        <div className="hero-bg-overlay"></div>
        <div className="hero-glow-orb-1"></div>
        <div className="hero-glow-orb-2"></div>
      </div>

      <div className="container hero-content-container">
        <div className="hero-main-layout">
          {/* Left Column: Headline, Bio, Key Metrics & CTAs */}
          <div className="hero-left-column">
            <div className="hero-badge-row">
              <div className="hero-status-pill">
                <span className="pulse-dot"></span>
                <span>Available for MEAL Architecture &amp; Field Evaluations</span>
              </div>
            </div>

            <p className="hero-overline">
              <Sparkles size={14} className="sparkle-icon" />
              <span>Monitoring · Evaluation · Accountability · Learning</span>
            </p>
            
            <h1 id="hero-title" className="hero-headline">
              From field evidence to <span className="headline-accent">better decisions.</span>
            </h1>
            
            <p className="hero-lead-text">
              I’m <strong>Ali Nawab Khan</strong>, a MEAL professional driving accountability across humanitarian, development, and public-sector initiatives in Pakistan. I formulate results frameworks, verify field delivery, assure data quality, and transform raw evidence into actionable executive follow-up.
            </p>

            <div className="hero-org-pill">
              <MapPin size={14} className="text-teal" />
              <span>Assistant Manager MEAL · Alkhidmat Foundation Pakistan · Lahore</span>
            </div>

            <div className="hero-actions-group">
              <a className="btn btn-primary-gradient" href="#work">
                <span>View Selected Work</span>
                <ArrowRight size={16} />
              </a>
              <a className="btn btn-glass" href="#contact">
                <Mail size={16} />
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Redesigned 3 Metric Glass Cards */}
            <div className="hero-metrics-cards">
              <div className="metric-glass-card">
                <div className="metric-top-bar">
                  <Layers size={16} className="metric-icon" />
                  <span className="metric-chip">Scale</span>
                </div>
                <strong className="metric-number"><CountUp value="8" /></strong>
                <span className="metric-label">Programme Sectors</span>
                <small className="metric-hint">WASH, Education, Microfinance...</small>
              </div>

              <div className="metric-glass-card">
                <div className="metric-top-bar">
                  <Database size={16} className="metric-icon" />
                  <span className="metric-chip">Audit</span>
                </div>
                <strong className="metric-number"><CountUp value="3,527" /></strong>
                <span className="metric-label">Schools Monitored</span>
                <small className="metric-hint">Punjab School Meal Initiative</small>
              </div>

              <div className="metric-glass-card">
                <div className="metric-top-bar">
                  <TrendingUp size={16} className="metric-icon" />
                  <span className="metric-chip">Impact</span>
                </div>
                <strong className="metric-number"><CountUp value="449k+" /></strong>
                <span className="metric-label">Beneficiaries Reached</span>
                <small className="metric-hint">Verified Student Enrollment</small>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Portrait Showcase with Interactive Stepper */}
          <div className="hero-right-column">
            <div className="portrait-showcase-card">
              <div className="portrait-image-frame">
                <img 
                  src="/ali-nawab-khan.jpg" 
                  alt="Ali Nawab Khan - Assistant Manager MEAL" 
                  className="portrait-photo"
                />
                <div className="portrait-scrim-gradient"></div>

                {/* Floating Badge 1 - Top Left */}
                <div className="showcase-floating-badge badge-top">
                  <ShieldCheck size={18} className="badge-ico-teal" />
                  <div>
                    <strong className="badge-head">MEAL Specialist</strong>
                    <span className="badge-desc">Alkhidmat Foundation Pakistan</span>
                  </div>
                </div>

                {/* Floating Badge 2 - Bottom Right */}
                <div className="showcase-floating-badge badge-bottom">
                  <Award size={18} className="badge-ico-gold" />
                  <div>
                    <strong className="badge-head">PKR 6 Billion</strong>
                    <span className="badge-desc">School Meal Programme Oversight</span>
                  </div>
                </div>
              </div>

              {/* Interactive Evidence Process Stepper Scroller */}
              <div className="stepper-widget-card">
                <div className="stepper-widget-top">
                  <div className="stepper-title-wrap">
                    <Activity size={16} className="text-teal" />
                    <strong>Evidence in Practice</strong>
                  </div>
                  <span className="stepper-counter-pill">
                    Step {portfolioData.process[activeStep].step} of 04
                  </span>
                </div>

                {/* Stepper Tabs Bar */}
                <div className="stepper-tabs-row" role="tablist">
                  {portfolioData.process.map((step, idx) => (
                    <button
                      key={step.step}
                      className={`stepper-tab-pill ${activeStep === idx ? 'active' : ''}`}
                      onClick={() => setActiveStep(idx)}
                      role="tab"
                      aria-selected={activeStep === idx}
                    >
                      <span className="tab-pill-num">{step.step}</span>
                      <span className="tab-pill-text">{step.title}</span>
                    </button>
                  ))}
                </div>

                {/* Active Step Highlight Box */}
                <div className="active-step-preview">
                  <div className="active-step-head">
                    <div className="step-indicator-dot"></div>
                    <strong>{portfolioData.process[activeStep].title}</strong>
                    <span className="active-step-sub">{portfolioData.process[activeStep].sub}</span>
                  </div>
                  <p className="active-step-desc">
                    {portfolioData.process[activeStep].desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Marquee Auto-Scroller Ticker */}
      <CredentialTicker />
    </section>
  );
}
