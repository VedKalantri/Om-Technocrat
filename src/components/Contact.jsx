import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    inquiryType: 'stamping',
    message: ''
  });
  
  const [status, setStatus] = useState(null); // 'success', 'error', or 'submitting'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      // Replace with YOUR_FORM_ID when putting in production
      const response = await fetch('https://formspree.io/f/xyzkpvkr', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({
          name: '',
          company: '',
          phone: '',
          email: '',
          inquiryType: 'stamping',
          message: ''
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section-padding container scroll-reveal">
      <div className="section-header">
        <span className="subtitle">Get In Touch</span>
        <h2>Contact Sales & Engineering</h2>
        <p>Inquire about manufacturing capacities, request progressive die quotations, or visit our plants in Nashik.</p>
      </div>

      <div className="grid-2 contact-grid">
        {/* Info panel with Google Map */}
        <div className="contact-info-panel">
          <div className="contact-details">
            {/* Phone */}
            <div className="contact-detail-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <div className="contact-detail-text">
                <h4>Call Sales Office</h4>
                <p><a href="tel:+912536614400">+91 253 6614400 / 01</a></p>
              </div>
            </div>

            {/* Email */}
            <div className="contact-detail-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <div className="contact-detail-text">
                <h4>Email Inquiries</h4>
                <p><a href="mailto:info@omtechnocrat.co.in">info@omtechnocrat.co.in</a></p>
                <p><a href="mailto:sales@omtechnocrat.co.in">sales@omtechnocrat.co.in</a></p>
              </div>
            </div>

            {/* Address */}
            <div className="contact-detail-item">
              <div className="contact-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="contact-detail-text">
                <h4>Registered Plant</h4>
                <p>Plot No. D-44/1, MIDC Area, Ambad, Nashik, Maharashtra 422010</p>
              </div>
            </div>
          </div>

          {/* Dynamic Map Frame */}
          <div className="map-embed">
            <iframe 
              title="OM Technocrat Plant Location Map"
              src="https://maps.google.com/maps?q=Om+Technocrat+Pvt+Ltd,+Plot+No+D-44/1,+MIDC,+Ambad,+Nashik&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              allowFullScreen="" 
              loading="lazy"
            ></iframe>
          </div>
        </div>

        {/* Contact Form with State Overlays */}
        <div className="contact-form-container">
          <form id="contactForm" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="formName">Full Name <span>*</span></label>
                <input 
                  type="text" 
                  id="formName" 
                  name="name" 
                  className="form-control" 
                  required 
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formCompany">Company Name</label>
                <input 
                  type="text" 
                  id="formCompany" 
                  name="company" 
                  className="form-control" 
                  value={formData.company}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="formPhone">Phone Number <span>*</span></label>
                <input 
                  type="tel" 
                  id="formPhone" 
                  name="phone" 
                  className="form-control" 
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="formEmail">Email Address <span>*</span></label>
                <input 
                  type="email" 
                  id="formEmail" 
                  name="email" 
                  className="form-control" 
                  required 
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="formInquiry">Inquiry Type <span>*</span></label>
              <select 
                id="formInquiry" 
                name="inquiryType" 
                className="form-control"
                value={formData.inquiryType}
                onChange={handleChange}
              >
                <option value="stamping">Sheet Metal Stampings / Press parts</option>
                <option value="seating">Automotive Seating Structures / Frames</option>
                <option value="tooling">CNC Progressive Dies & Jigs tooling</option>
                <option value="careers">Careers & HR recruiting</option>
                <option value="other">General Business inquiry</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="formMessage">Message <span>*</span></label>
              <textarea 
                id="formMessage" 
                name="message" 
                className="form-control" 
                required
                value={formData.message}
                onChange={handleChange}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary form-submit-btn" 
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Transmitting...' : 'Send Inquiry'}
            </button>
          </form>

          {/* Form success popup overlay */}
          <div className={`form-status-overlay status-success ${status === 'success' ? 'active' : ''}`} id="formSuccessState">
            <div className="status-icon">✓</div>
            <h3>Inquiry Transmitted</h3>
            <p>Your inquiry has been successfully sent. Our sales team will follow up within 24 business hours.</p>
            <button className="btn btn-primary" onClick={() => setStatus(null)}>Send Another Message</button>
          </div>

          {/* Form error popup overlay */}
          <div className={`form-status-overlay status-error ${status === 'error' ? 'active' : ''}`} id="formErrorState">
            <div className="status-icon">✕</div>
            <h3>Transmission Failure</h3>
            <p>Unable to connect to the server. Please check your internet connection or email us directly.</p>
            <button className="btn btn-primary" onClick={() => setStatus(null)}>Try Again</button>
          </div>
        </div>
      </div>
    </section>
  );
}
