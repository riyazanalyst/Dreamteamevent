import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';

export default function OurWork() {
  const config = useConfig();
  const [activeCategory, setActiveCategory] = useState('ALL');

  if (!config.ourWork) return null;

  const categories = config.ourWork.categories || ['ALL'];
  const images = config.ourWork.images || [];

  const filteredImages = activeCategory.toUpperCase() === 'ALL'
    ? images
    : images.filter(img => img.category?.toUpperCase() === activeCategory.toUpperCase());

  const label = config.ourWork.label || "Our Portfolio";
  const title = config.ourWork.title || "SHOWCASE OF EXCELLENCE";
  const bannerImg = config.ourWork.bannerImage || 'images/why-center.jpg';

  return (
    <>
      {/* ── BREADCRUMB BANNER ── */}
      <div 
        className="inner-page-banner"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${bannerImg})` }}
      >
        <h1>{title}</h1>
        <p>Home / {label}</p>
      </div>

      <section className="inner-page-content" id="our-work">
        <span className="section-label">{label}</span>
        <h2 className="section-title">{title}</h2>
        <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>
        {config.ourWork.subtitle && (
          <p style={{ maxWidth: '850px', margin: '20px auto 30px', fontSize: '.88rem', color: 'var(--text-light)', lineHeight: '1.8', textAlign: 'center' }}>
            {config.ourWork.subtitle}
          </p>
        )}
        
        <div className="filter-buttons">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`filter-btn ${activeCategory.toUpperCase() === cat.toUpperCase() ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-grid">
          {filteredImages.map((g, idx) => (
            <div className="gallery-item reveal" key={idx} style={{ transitionDelay: `${(idx % 4) * 80}ms` }}>
              <img src={g.src} alt={`${g.category || 'Portfolio'} Image`} loading="lazy" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
