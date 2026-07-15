document.addEventListener('DOMContentLoaded', () => {
  // Initialize all features
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initSmoothScroll();
  initContactForm();
  initLightbox();
});

/* ==========================================================================
   1. NAVBAR SCROLL TRANSITION
   ========================================================================== */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  const checkScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  // Run on load and scroll
  window.addEventListener('scroll', checkScroll);
  checkScroll();

  // Active Link Highlighter on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 100; // Offset for navbar height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   2. MOBILE HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  const toggleMenu = () => {
    const isOpen = hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Toggle body scroll to prevent scrolling when menu is open
    body.style.overflow = isOpen ? 'hidden' : '';
    
    // Accessibility: toggle aria-expanded
    hamburger.setAttribute('aria-expanded', isOpen);
  };

  const closeMenu = () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    body.style.overflow = '';
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', toggleMenu);

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu if window is resized above tablet breakpoint
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });

  // Focus trap for accessibility in mobile menu
  navMenu.addEventListener('keydown', (e) => {
    if (e.key === 'Tab' && navMenu.classList.contains('active')) {
      const focusables = navMenu.querySelectorAll('a, button');
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    }
  });
}

/* ==========================================================================
   3. SCROLL REVEAL ANIMATIONS (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // Viewport
      threshold: 0.15, // Trigger when 15% of element is visible
      rootMargin: '0px 0px -50px 0px' // Margins around root
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once revealed, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(element => {
      element.classList.add('revealed');
    });
  }
}

/* ==========================================================================
   4. SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================================================== */
function initSmoothScroll() {
  const scrollLinks = document.querySelectorAll('a[href^="#"]');

  scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        e.preventDefault();
        
        // Retrieve dynamic navbar height offset
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/* ==========================================================================
   5. CONTACT FORM (Formspree AJAX)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successOverlay = document.getElementById('formSuccessState');
  const errorOverlay = document.getElementById('formErrorState');
  const closeButtons = document.querySelectorAll('.status-close-btn');

  const showOverlay = (overlay) => {
    overlay.classList.add('active');
    // Set focus to the close button inside the overlay for accessibility
    const closeBtn = overlay.querySelector('.status-close-btn');
    if (closeBtn) closeBtn.focus();
  };

  const closeOverlays = () => {
    successOverlay.classList.remove('active');
    errorOverlay.classList.remove('active');
  };

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      closeOverlays();
      form.reset();
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    
    // Visual feedback for submitting state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Message...';

    const formData = new FormData(form);
    const formAction = form.getAttribute('action');

    try {
      const response = await fetch(formAction, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        showOverlay(successOverlay);
        form.reset();
      } else {
        const errorData = await response.json();
        console.error('Formspree response error:', errorData);
        showOverlay(errorOverlay);
      }
    } catch (error) {
      console.error('Formspree fetch error:', error);
      showOverlay(errorOverlay);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
    }
  });
}

/* ==========================================================================
   6. LIGHTBOX GALLERY
   ========================================================================== */
function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item[data-media-url]');
  const lightbox = document.getElementById('galleryLightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxVideo = lightbox.querySelector('.lightbox-video');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close-btn');
  const prevBtn = lightbox.querySelector('.lightbox-prev-btn');
  const nextBtn = lightbox.querySelector('.lightbox-next-btn');

  let currentIndex = 0;
  const mediaList = [];

  // Parse media from gallery items
  galleryItems.forEach((item, index) => {
    mediaList.push({
      url: item.getAttribute('data-media-url'),
      type: item.getAttribute('data-media-type') || 'image',
      caption: item.querySelector('.gallery-overlay h4')?.textContent || `Gallery Image ${index + 1}`
    });

    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  const openLightbox = (index) => {
    currentIndex = index;
    updateLightboxMedia();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scroll
    closeBtn.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    // Pause video if playing
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = '';
    }
  };

  const updateLightboxMedia = () => {
    const item = mediaList[currentIndex];
    
    if (item.type === 'video') {
      lightboxImg.style.display = 'none';
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = item.url;
      lightboxVideo.play().catch(e => console.log('Autoplay blocked:', e));
    } else {
      lightboxVideo.style.display = 'none';
      lightboxVideo.pause();
      lightboxVideo.src = '';
      lightboxImg.style.display = 'block';
      lightboxImg.src = item.url;
      lightboxImg.alt = item.caption;
    }

    lightboxCaption.textContent = item.caption;
  };

  const navigatePrev = () => {
    currentIndex = (currentIndex === 0) ? mediaList.length - 1 : currentIndex - 1;
    updateLightboxMedia();
  };

  const navigateNext = () => {
    currentIndex = (currentIndex === mediaList.length - 1) ? 0 : currentIndex + 1;
    updateLightboxMedia();
  };

  // Button triggers
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', navigatePrev);
  nextBtn.addEventListener('click', navigateNext);

  // Close when clicking outside content container
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft') {
      navigatePrev();
    } else if (e.key === 'ArrowRight') {
      navigateNext();
    }
  });
}
