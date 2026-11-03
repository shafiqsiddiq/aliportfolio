import React, { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label="Ali Nawab Khan, back to top">
          <span className="monogram" aria-hidden="true">ANK</span>
          <span>
            Ali Nawab Khan
            <span>MEAL &amp; Programme Evaluation</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#profile">Profile</a>
          <a href="#work">Selected work</a>
          <a href="#expertise">Expertise</a>
          <a href="#writing">Writing</a>
          <a href="#experience">Experience</a>
          <a className="nav-contact" href="#contact">Contact</a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="mobile-toggle" 
          onClick={toggleMobileMenu} 
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <nav className="mobile-nav" aria-label="Mobile navigation">
            <a href="#profile" onClick={closeMenu}>Profile</a>
            <a href="#work" onClick={closeMenu}>Selected work</a>
            <a href="#expertise" onClick={closeMenu}>Expertise</a>
            <a href="#writing" onClick={closeMenu}>Writing</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a className="nav-contact mobile-contact-btn" href="#contact" onClick={closeMenu}>
              <Mail size={16} /> Contact
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
