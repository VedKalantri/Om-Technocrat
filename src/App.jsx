import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Clients from './components/Clients';
import Products from './components/Products';
import Equipment from './components/Equipment';
import Gallery from './components/Gallery';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Theme State (Load from localStorage or system theme)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    return prefersLight ? 'light' : 'dark';
  });

  // Scroll Progress Percentage State
  const [scrollPercent, setScrollPercent] = useState(0);

  // Lightbox Modal State
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    media: [],
    currentIndex: 0
  });

  // Toggle Theme Switch
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Sync theme with Document Attribute and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Scroll Tracker & Viewport Intersection Observer
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollPercent((window.scrollY / scrollHeight) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Scroll reveal observer Setup
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observerOptions = {
      root: null,
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, observerInstance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observerInstance.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // Lightbox Keyboard Navigation Event Listeners
  useEffect(() => {
    if (!lightbox.isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        navigatePrev();
      } else if (e.key === 'ArrowRight') {
        navigateNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox.isOpen, lightbox.currentIndex, lightbox.media]);

  // Open Lightbox
  const openLightbox = (mediaList, index) => {
    setLightbox({
      isOpen: true,
      media: mediaList,
      currentIndex: index
    });
  };

  // Close Lightbox
  const closeLightbox = () => {
    setLightbox((prev) => ({ ...prev, isOpen: false }));
  };

  // Navigate Prev Lightbox Item
  const navigatePrev = () => {
    setLightbox((prev) => {
      const idx = prev.currentIndex === 0 ? prev.media.length - 1 : prev.currentIndex - 1;
      return { ...prev, currentIndex: idx };
    });
  };

  // Navigate Next Lightbox Item
  const navigateNext = () => {
    setLightbox((prev) => {
      const idx = prev.currentIndex === prev.media.length - 1 ? 0 : prev.currentIndex + 1;
      return { ...prev, currentIndex: idx };
    });
  };

  const activeMedia = lightbox.media[lightbox.currentIndex];

  return (
    <>
      {/* Top scroll width bar */}
      <div className="scroll-progress" style={{ width: `${scrollPercent}%` }}></div>

      {/* Corporate Page structure */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        <About />
        <Clients />
        <Products />
        <Equipment />
        <Gallery onOpenLightbox={openLightbox} />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {/* React portal Lightbox Modal */}
      {lightbox.isOpen && activeMedia && (
        <div 
          className="lightbox active" 
          role="dialog" 
          aria-modal="true" 
          aria-label="Media Lightbox Viewer"
          onClick={(e) => {
            if (e.target.classList.contains('lightbox')) {
              closeLightbox();
            }
          }}
        >
          <button className="lightbox-close-btn" aria-label="Close Lightbox" onClick={closeLightbox}>&times;</button>
          
          <button className="lightbox-nav-btn lightbox-prev-btn" aria-label="Previous Media" onClick={navigatePrev}>&lsquo;</button>
          
          <div className="lightbox-content-container">
            {activeMedia.type === 'image' ? (
              <img src={activeMedia.src} alt={activeMedia.caption} className="lightbox-media lightbox-img" />
            ) : (
              <video src={activeMedia.src} controls autoPlay className="lightbox-media lightbox-video"></video>
            )}
            <div className="lightbox-caption">{activeMedia.caption}</div>
          </div>

          <button className="lightbox-nav-btn lightbox-next-btn" aria-label="Next Media" onClick={navigateNext}>&rsaquo;</button>
        </div>
      )}
    </>
  );
}
