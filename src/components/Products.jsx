import React from 'react';

export default function Products() {
  const productsList = [
    {
      id: 'seat-frames',
      title: 'Automotive Seat Frames',
      desc: 'Welded assembly of front and rear passenger seat frames designed for optimal structural safety and ergonomics.',
      img: '/assets/img/product_seat_frames.png'
    },
    {
      id: 'suv-row-frames',
      title: 'SUV Second Row Frames',
      desc: 'Critical load-bearing structural seating frames tailored for commercial utility vehicles and modern passenger SUVs.',
      img: '/assets/img/product_suv_row_frames.png'
    },
    {
      id: 'cushion-pans',
      title: 'Stamped Cushion Pans',
      desc: 'Form-pressed cushion base pans manufactured under precise stamping pressure controls for high structural stability.',
      img: '/assets/img/product_cushion_pan.png'
    },
    {
      id: 'stampings',
      title: 'Sheet Metal Stampings',
      desc: 'Custom-designed structural automotive components stamped from premium-grade structural steel coils.',
      img: '/assets/img/product_sheet_metal.png'
    },
    {
      id: 'tooling-dies',
      title: 'Stamping Tools & Dies',
      desc: 'In-house designed progressive dies, single-stage punch tools, and specialized welding jigs for production lines.',
      img: '/assets/img/product_frame_tools.png'
    },
    {
      id: 'risers',
      title: 'SUV Seat Risers',
      desc: 'High-strength structural seating mounting brackets and risers configured for off-road utility vehicle models.',
      img: '/assets/img/product_seat_risers.png'
    }
  ];

  return (
    <section id="products" className="section-padding container scroll-reveal">
      <div className="section-header">
        <span className="subtitle">Product Portfolio</span>
        <h2>Precision Automotive Parts</h2>
        <p>Explore our range of heavy-duty seating frames, stamped cushion pans, and sheet metal assemblies.</p>
      </div>

      <div className="grid-3">
        {productsList.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-img-wrapper">
              <img src={product.img} alt={product.title} loading="lazy" />
            </div>
            <div className="product-info">
              <h3>{product.title}</h3>
              <p>{product.desc}</p>
              <a href="#contact" className="product-link" onClick={(e) => { e.preventDefault(); document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>
                Inquire Details <span>&rarr;</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
