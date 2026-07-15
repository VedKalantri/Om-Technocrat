import React from 'react';

export default function About() {
  return (
    <section id="about" className="section-padding container scroll-reveal">
      <div className="section-header">
        <span className="subtitle">Who We Are</span>
        <h2>About OM Technocrat</h2>
        <p>A legacy of industrial strength, manufacturing excellence, and zero-defect quality delivery since 1994.</p>
      </div>

      <div className="grid-2 about-grid">
        <div className="about-text">
          <h3>Decades of Engineering Precision</h3>
          <p>
            Established in 1994 in Nashik, Maharashtra, <strong>OM TECHNOCRAT PVT. LTD.</strong> has grown from a specialized tooling shop into a premier Tier-1 manufacturer of automotive stampings and seating structures. 
          </p>
          <p>
            Operating across multiple state-of-the-art facilities, we provide end-to-end solutions from tooling design and sheet metal stamping to robotized welding and surface coatings, ensuring high structural integrity and passenger safety.
          </p>

          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-num">30+</div>
              <div className="stat-label">Years of Expertise</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">3</div>
              <div className="stat-label">Production Plants</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">1.5M+</div>
              <div className="stat-label">Parts Annually</div>
            </div>
            <div className="stat-item">
              <div className="stat-num">150+</div>
              <div className="stat-label">Machinery Units</div>
            </div>
          </div>
        </div>

        <div className="about-image">
          <div className="tech-card">
            <h4 style={{ marginBottom: 'var(--space-2)' }}>Our Quality Mandate</h4>
            <p style={{ fontSize: 'var(--fs-xs)', lineHeight: '1.7' }}>
              We adhere strictly to IATF 16949:2016 guidelines, running laser-guided checks, weld-penetration analysis, and stamping load monitors. Every batch is traceable back to the raw steel coil, ensuring zero field defects.
            </p>
          </div>
        </div>
      </div>

      {/* Plants Showcase Grid */}
      <div className="plants-section">
        <h3 className="plants-title">Manufacturing Locations</h3>
        <div className="grid-3">
          {/* Plant 1 */}
          <div className="plant-card">
            <div className="plant-img-wrapper">
              <img src="/assets/img/plant_1.png" alt="Om Technocrat Plant I HQ" loading="lazy" />
              <span className="plant-badge">Plant I</span>
            </div>
            <div className="plant-info">
              <div className="plant-meta">Ambad, Nashik</div>
              <h4>Corporate HQ & Assembly</h4>
              <p style={{ fontSize: 'var(--fs-xs)' }}>Corporate headquarters and main assembly lines for automotive passenger seat frames.</p>
            </div>
          </div>

          {/* Plant 2 */}
          <div className="plant-card">
            <div className="plant-img-wrapper">
              <img src="/assets/img/plant_2.png" alt="Om Technocrat Plant II Press Shop" loading="lazy" />
              <span className="plant-badge">Plant II</span>
            </div>
            <div className="plant-info">
              <div className="plant-meta">Ambad, Nashik</div>
              <h4>Welding & Press Shop</h4>
              <p style={{ fontSize: 'var(--fs-xs)' }}>Features our heavy stamping press shop and automated robotic CO2 welding cells.</p>
            </div>
          </div>

          {/* Plant 3 */}
          <div className="plant-card">
            <div className="plant-img-wrapper">
              <img src="/assets/img/plant_3.png" alt="Om Technocrat Plant III CNC Tool Room" loading="lazy" />
              <span className="plant-badge">Plant III</span>
            </div>
            <div className="plant-info">
              <div className="plant-meta">Sinnar, Nashik</div>
              <h4>CNC Tool Room & Press Shop</h4>
              <p style={{ fontSize: 'var(--fs-xs)' }}>Advanced CNC tool room specialized in the prototyping and production of progressive dies.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
