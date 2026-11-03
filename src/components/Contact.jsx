import React, { useState } from 'react';
import { Mail, Check, Copy, Send, MessageSquare, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    programme: 'General Inquiry',
    message: ''
  });

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      // Create mailto fallback link with prefilled details
      const subject = encodeURIComponent(`Inquiry from ${formData.name} (${formData.organization || 'Individual'})`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\nOrganization: ${formData.organization}\nProgramme Area: ${formData.programme}\n\nMessage:\n${formData.message}`);
      window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
    }, 1200);
  };

  return (
    <section className="contact contact-enhanced" id="contact">
      <div className="container contact-grid-enhanced">
        {/* Left Column: Direct info & highlights */}
        <div className="contact-info-col">
          <p className="eyebrow">Contact &amp; Collaboration</p>
          <h2>Let’s discuss how evidence can strengthen your programme.</h2>
          <p className="contact-lead">
            For MEAL leadership roles, baseline/endline evaluations, monitoring systems architecture, or technical collaboration, please reach out directly.
          </p>

          <div className="contact-methods-box">
            <div className="contact-method-item">
              <div className="contact-method-icon">
                <Mail size={20} />
              </div>
              <div className="contact-method-detail">
                <small>Direct Email</small>
                <a className="email-link" href={`mailto:${portfolioData.personal.email}`}>
                  {portfolioData.personal.email}
                </a>
              </div>
              <button 
                className="copy-btn-enhanced" 
                onClick={copyEmail}
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? (
                  <span className="copied-state"><Check size={14} /> Copied!</span>
                ) : (
                  <span className="copy-state"><Copy size={14} /> Copy</span>
                )}
              </button>
            </div>

            <div className="contact-method-item">
              <div className="contact-method-icon">
                <MapPin size={20} />
              </div>
              <div className="contact-method-detail">
                <small>Office Location</small>
                <strong>Alkhidmat Foundation Head Office, Lahore, Pakistan</strong>
              </div>
            </div>
          </div>

          <div className="contact-guarantee-note">
            <CheckCircle2 size={16} className="text-teal" />
            <span>Prompt responses guaranteed for humanitarian and development evaluations.</span>
          </div>
        </div>

        {/* Right Column: Interactive Quick Inquiry Form */}
        <div className="contact-form-wrapper">
          <div className="contact-form-card">
            <div className="form-card-header">
              <MessageSquare size={18} className="text-teal" />
              <h3>Send a Direct Message</h3>
            </div>

            {formSubmitted ? (
              <div className="form-success-alert">
                <CheckCircle2 size={36} className="success-icon" />
                <h4>Inquiry Prepared!</h4>
                <p>Opening your default email client to send your message to <strong>{portfolioData.personal.email}</strong>.</p>
                <button 
                  className="btn btn-fill btn-reset" 
                  onClick={() => setFormSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="inquiry-form">
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-name">Your Name *</label>
                    <input 
                      type="text" 
                      id="contact-name"
                      name="name" 
                      required 
                      placeholder="e.g. Tariq Ahmed" 
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address *</label>
                    <input 
                      type="email" 
                      id="contact-email"
                      name="email" 
                      required 
                      placeholder="e.g. name@organization.org" 
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="contact-org">Organization / Agency</label>
                    <input 
                      type="text" 
                      id="contact-org"
                      name="organization" 
                      placeholder="e.g. UN, INGO, Dept" 
                      value={formData.organization}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-prog">Programme Interest</label>
                    <select 
                      id="contact-prog"
                      name="programme"
                      value={formData.programme}
                      onChange={handleInputChange}
                    >
                      <option value="General Inquiry">General MEAL Inquiry</option>
                      <option value="Digital MEAL ERP">Digital MEAL &amp; ERP Systems</option>
                      <option value="Education Monitoring">Education &amp; School Feeding</option>
                      <option value="Humanitarian & Relief">Humanitarian &amp; Relief Operations</option>
                      <option value="WASH & Health">WASH &amp; Infrastructure Audits</option>
                      <option value="Independent Evaluation">Independent Programme Evaluation</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-msg">Message or Brief Overview *</label>
                  <textarea 
                    id="contact-msg"
                    name="message" 
                    rows={4} 
                    required
                    placeholder="Briefly describe your programme, evaluation requirements, or timelines..."
                    value={formData.message}
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-fill btn-submit">
                  <Send size={16} /> Send Inquiry to Ali
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
