import React from 'react';

export default function Hero() {
  const handleScrollClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('about');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Video Backdrop */}
      <div className="hero-video-container">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="/assets/img/hero_poster.png"
        >
          <source src="/assets/video/factory.mp4" type="video/mp4" />
          <div className="hero-poster-fallback" style={{ backgroundImage: "url('/assets/img/hero_poster.png')" }}></div>
        </video>
      </div>
      
      {/* Industrial Mood Overlay */}
      <div className="hero-overlay"></div>

      <div className="container">
        <div className="hero-content scroll-reveal">
          <div className="hero-tagline">
            Precision Engineering since 1994
          </div>
          <h1>
            Engineered for Strength,<br />
            <span>Manufactured for Safety</span>
          </h1>
          <p className="hero-desc">
            OM Technocrat is an IATF 16949:2016 certified leader in manufacturing high-precision automotive sheet metal stampings, critical welded assemblies, and passenger vehicle seating structures for India's leading OEMs.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>Work with us</a>
            <a href="#products" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('products').scrollIntoView({ behavior: 'smooth' }); }}>View Products</a>
          </div>
        </div>
      </div>

      {/* Mouse Scroll Animation indicator */}
      <a href="#about" className="hero-scroll-indicator" onClick={handleScrollClick}>
        <span>SCROLL</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </a>
    </section>
  );
}
