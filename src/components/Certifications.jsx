import React from 'react';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding bg-dark">
      <div className="container scroll-reveal">
        <div className="section-header">
          <span className="subtitle" style={{ color: 'var(--color-primary)' }}>Standard Compliance</span>
          <h2>Quality Certifications</h2>
          <p>We implement robust, internationally recognized quality assurance methodologies across all engineering lines.</p>
        </div>

        <div className="grid-2 cert-grid">
          {/* Cert 1 */}
          <div className="cert-badge-box">
            <div className="cert-badge-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <h3>IATF 16949:2016 Certified</h3>
            <p>
              Certified by leading registrar agencies. We execute comprehensive failure-mode-effects-analysis (FMEA), production-part-approval-process (PPAP) verification steps, and statistical process controls to maintain elite OEM standards.
            </p>
          </div>

          {/* ZED Progress Bar */}
          <div className="cert-badge-box">
            <div className="cert-badge-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
            </div>
            <h3>Zero Defect Zero Effect (ZED)</h3>
            <p>
              In alignment with the Government of India's ZED initiative, we are actively implementing ecological footprint reductions and robust manufacturing checks.
            </p>
            <div className="zed-progress-container">
              <div className="zed-progress-label">
                <span>ZED Gold Rating Progress</span>
                <span>75% Achieved</span>
              </div>
              <div className="zed-progress-bar">
                <div className="zed-progress-fill" style={{ width: '75%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
