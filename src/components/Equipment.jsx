import React from 'react';

export default function Equipment() {
  const machineryList = [
    { type: 'Hydraulic Presses', capacity: '100T to 400T Capacity', quantity: '08 Units' },
    { type: 'Pneumatic / Mechanical Power Presses', capacity: '10T to 250T Capacity', quantity: '42 Units' },
    { type: 'Robotic CO2 Welding Cells', capacity: 'Double Table Automated Stations', quantity: '06 Stations' },
    { type: 'CNC Vertical Machining Centers (VMC)', capacity: 'High-speed Tool Room Grade', quantity: '04 Units' },
    { type: 'CNC Wire Cut Machine', capacity: 'Precision Eroders', quantity: '02 Units' },
    { type: 'CO2 / Spot Welding Machines', capacity: 'Manual & Semi-Automated Lines', quantity: '35 Units' },
    { type: 'Laser Scanning Arm & Profile Projector', capacity: 'Inspection Metrology Lab', quantity: '02 Systems' }
  ];

  return (
    <section id="equipment" className="section-padding bg-dark">
      <div className="container scroll-reveal">
        <div className="section-header">
          <span className="subtitle" style={{ color: 'var(--color-primary)' }}>Our Infrastructure</span>
          <h2>Machinery & Capacity</h2>
          <p>Equipped with modern press shops, CNC tool rooms, and robotic assembly cells to deliver scaled production.</p>
        </div>

        <div className="grid-2 equipment-grid">
          <div className="table-wrapper">
            <table className="capacity-table">
              <thead>
                <tr>
                  <th>Machine Type</th>
                  <th>Specifications</th>
                  <th>Quantity</th>
                </tr>
              </thead>
              <tbody>
                {machineryList.map((machine, index) => (
                  <tr key={index}>
                    <td><strong>{machine.type}</strong></td>
                    <td>{machine.capacity}</td>
                    <td>{machine.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="machinery-stats">
            <p className="machinery-desc">
              Our stamping plants run high-capacity lines starting from 10 tons up to 400 tons heavy-draw hydraulic presses. This enables the stamping of structural components and deep-draw sheet metal products.
            </p>
            <div className="machinery-highlight-box">
              <h4>Advanced CNC Tool Room</h4>
              <p style={{ fontSize: 'var(--fs-xs)', marginBottom: 0 }}>
                Our Tool Room division in Plant III houses dedicated CNC Vertical Machining Centers (VMC) and high-accuracy Wire Cut eroders. This allows us to build, repair, and iterate custom progressive dies and fixtures with micron accuracy, minimizing turnaround times for client prototypes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
