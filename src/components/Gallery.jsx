import React from 'react';

export default function Gallery({ onOpenLightbox }) {
  const mediaList = [
    {
      type: 'image',
      src: '/assets/img/product_seat_frames.png',
      caption: 'Automotive Front Driver Seat Frame Assembly'
    },
    {
      type: 'image',
      src: '/assets/img/product_cushion_pan.png',
      caption: 'Form-pressed structural steel cushion pan base'
    },
    {
      type: 'image',
      src: '/assets/img/plant_1.png',
      caption: 'Om Technocrat Plant I Headquarters - Ambad Nashik'
    },
    {
      type: 'image',
      src: '/assets/img/plant_2.png',
      caption: 'Plant II Robotic spot welding assembly line'
    },
    {
      type: 'image',
      src: '/assets/img/plant_3.png',
      caption: 'Plant III Sinnar CNC tooling room and die manufacture'
    },
    {
      type: 'image',
      src: '/assets/img/product_sheet_metal.png',
      caption: 'Automotive deep-draw stamped panel parts'
    }
  ];

  return (
    <section id="gallery" className="section-padding container scroll-reveal">
      <div className="section-header">
        <span className="subtitle">Showcase</span>
        <h2>Shopfloor Gallery</h2>
        <p>Take a virtual tour of our production plants, advanced press shops, robotic welding lines, and metrology labs.</p>
      </div>

      <div className="gallery-grid">
        {mediaList.map((item, index) => (
          <div 
            key={index} 
            className="gallery-item"
            onClick={() => onOpenLightbox(mediaList, index)}
          >
            <img src={item.src} alt={item.caption} loading="lazy" />
            <div className="gallery-overlay">
              <div className="gallery-icon-wrap">
                {/* Plus sign */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
              <h4>{item.caption}</h4>
              <span>View Image</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
