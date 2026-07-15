import React, { useState, useEffect } from 'react';

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Add background blur on scroll
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section link
      const sections = ['home', 'about', 'products', 'equipment', 'gallery', 'certifications', 'contact'];
      let currentSection = 'home';
      
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            currentSection = sectionId;
          }
        }
      }
      setActiveLink(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        {/* Brand Monogram */}
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <span className="logo-icon">OM</span>
          <span className="logo-text">TECHNOCRAT</span>
        </a>

        {/* Navigation links drawer */}
        <div className={`nav-menu ${mobileMenuOpen ? 'active' : ''}`} id="navMenu">
          <a href="#home" className={`nav-link ${activeLink === 'home' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>Home</a>
          <a href="#about" className={`nav-link ${activeLink === 'about' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About</a>
          <a href="#products" className={`nav-link ${activeLink === 'products' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}>Products</a>
          <a href="#equipment" className={`nav-link ${activeLink === 'equipment' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('equipment'); }}>Machinery</a>
          <a href="#gallery" className={`nav-link ${activeLink === 'gallery' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('gallery'); }}>Gallery</a>
          <a href="#certifications" className={`nav-link ${activeLink === 'certifications' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('certifications'); }}>Certifications</a>
          <a href="#contact" className={`nav-link ${activeLink === 'contact' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Contact</a>
        </div>

        {/* Right action toggle and menu button */}
        <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          {/* Custom Theme Switch Toggle */}
          <button 
            id="themeToggle" 
            className="theme-switch-container" 
            aria-label="Toggle Light and Dark Theme"
            onClick={toggleTheme}
          >
            <span className="theme-switch-track">
              <span className="theme-switch-knob">
                {/* Moon Icon inside knob */}
                <svg className="moon-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
                {/* Sun Icon inside knob */}
                <svg className="sun-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                </svg>
              </span>
            </span>
          </button>

          {/* Hamburger Mobile Menu Toggle */}
          <button 
            className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} 
            id="hamburger" 
            aria-label="Toggle Navigation Menu" 
            aria-expanded={mobileMenuOpen}
            aria-controls="navMenu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
