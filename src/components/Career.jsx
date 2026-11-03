import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, GraduationCap, Award, Wrench, Calendar, MapPin } from 'lucide-react';

export default function Career() {
  return (
    <section className="section career" id="experience">
      <div className="container">
        <div className="career-layout">
          <div className="career-intro">
            <p className="eyebrow">Career &amp; learning</p>
            <h2>A foundation in delivery, policy and evidence.</h2>
            <p>
              My experience spans NGO programme monitoring, public education systems and parliamentary research. 
              I hold a BS in Political Science from Government College University Faisalabad and am pursuing an MS in Project Management at UMT Lahore.
            </p>

            {/* Academic Degrees Box */}
            <div className="education-box">
              <div className="edu-box-title">
                <GraduationCap size={18} className="edu-icon" />
                <span>Academic Qualifications</span>
              </div>
              <div className="edu-items">
                {portfolioData.education.map((edu, idx) => (
                  <div className="edu-item" key={idx}>
                    <strong>{edu.degree}</strong>
                    <span>{edu.institution} · {edu.location}</span>
                    <small className="edu-status">{edu.status}</small>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="timeline-container">
            <div className="timeline-header">
              <Briefcase size={16} />
              <span>Professional Appointments</span>
            </div>
            <div className="timeline">
              {portfolioData.career.map((item, idx) => (
                <div className="timeline-item" key={idx}>
                  <div className="timeline-time-col">
                    <time>{item.period}</time>
                    <span className="timeline-dot"></span>
                  </div>
                  <div className="timeline-content-col">
                    <h3>{item.role}</h3>
                    <p className="timeline-org">{item.organization}</p>
                    <p className="timeline-desc">{item.desc}</p>
                    <div className="timeline-loc">
                      <MapPin size={12} />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Credentials & Tools */}
        <div className="credentials-enhanced">
          <div className="credentials-card">
            <div className="cred-card-header">
              <Award size={18} className="cred-icon" />
              <h3>Selected Professional Development</h3>
            </div>
            <div className="cert-list">
              {portfolioData.development.map((cert, cIdx) => (
                <div className="cert-chip" key={cIdx}>
                  <div className="cert-issuer">{cert.issuer}</div>
                  <strong className="cert-name">{cert.title}</strong>
                  <span className="cert-type">{cert.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="credentials-card">
            <div className="cred-card-header">
              <Wrench size={18} className="cred-icon" />
              <h3>Tools &amp; Technical Competencies</h3>
            </div>
            <div className="tools-cloud">
              {portfolioData.tools.map((tool, tIdx) => (
                <span className="tool-pill" key={tIdx}>
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
