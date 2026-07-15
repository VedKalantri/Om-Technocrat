import React from 'react';

export default function Clients() {
  const clientsList = [
    { name: 'Mahindra & Mahindra' },
    { name: 'Lear Corporation' },
    { name: 'Adient Seating' },
    { name: 'Tata Motors' },
    { name: 'Magna Automotive' },
    { name: 'Bharat Seats' }
  ];

  return (
    <section className="section-padding bg-dark">
      <div className="container scroll-reveal">
        <div className="section-header">
          <span className="subtitle" style={{ color: 'var(--color-primary)' }}>Our Partners</span>
          <h2>Trusted By Industry Leaders</h2>
          <p>We manufacture critical seating structures and stampings for India's major automotive OEMs.</p>
        </div>

        <div className="client-grid">
          {clientsList.map((client, index) => (
            <div key={index} className="client-logo-card">
              <div className="client-text-logo">{client.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
