import React from 'react';

export default function Footer() {
  const handleNavClick = (sectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer bg-dark">
      <div className="container">
        <div className="grid-4 footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <span className="logo" style={{ cursor: 'pointer' }} onClick={() => handleNavClick('home')}>
              <span className="logo-icon">OM</span>
              <span className="logo-text">TECHNOCRAT</span>
            </span>
            <p>
              Leading OEM manufacturer of high-precision passenger vehicle seating frames, progressive tooling, and heavy draw stampings since 1994.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4>Solutions</h4>
            <ul>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}>Seat Frames</a></li>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}>Stamping Dies</a></li>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}>Cushion Pans</a></li>
              <li><a href="#products" onClick={(e) => { e.preventDefault(); handleNavClick('products'); }}>Seat Risers</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }}>About Us</a></li>
              <li><a href="#equipment" onClick={(e) => { e.preventDefault(); handleNavClick('equipment'); }}>Infrastructure</a></li>
              <li><a href="#certifications" onClick={(e) => { e.preventDefault(); handleNavClick('certifications'); }}>Certifications</a></li>
              <li><a href="#contact" onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}>Careers</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Locate Us</h4>
            <p style={{ lineHeight: '1.6', fontSize: 'var(--fs-xs)' }}>
              Plot No. D-44/1, MIDC Ambad,<br />
              Nashik, MH 422010 India
            </p>
            <p style={{ marginTop: '10px', fontSize: 'var(--fs-xs)' }}>
              Tel: <a href="tel:+912536614400" style={{ color: 'var(--color-primary)' }}>+91 253 6614400</a>
            </p>
          </div>
        </div>

        {/* Bottom Socials & copyright */}
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} OM TECHNOCRAT PVT. LTD. All rights reserved.</p>
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn Profile">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="YouTube Channel">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
