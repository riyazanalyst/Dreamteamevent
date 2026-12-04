import React from 'react';
import { useConfig } from '../hooks/useConfig';

export default function Services() {
  const config = useConfig();
  if (!config.services) return null;

  return (
    <section className="services-section reveal" id="services">
      <span className="section-label">{config.services.label}</span>
      <h2 className="section-title">{config.services.title}</h2>
      <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>
      <p>{config.services.subtitle}</p>
      <div className="services-grid">
        {config.services.items?.map((s, idx) => (
          <div className="service-card reveal" key={idx} style={{ transitionDelay: `${idx * 100}ms` }}>
            <img src={s.image} alt={s.name} loading="lazy" />
            <div className="service-overlay">
              <h3 className="service-name">{s.name}</h3>
              {s.description && (
                <p className="service-desc">{s.description}</p>
              )}
              <a href="#" className="service-more">Know More</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
