import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';

export default function EventHighlights() {
  const config = useConfig();
  const [activeVideo, setActiveVideo] = useState(null); // stores youtubeUrl

  if (!config.highlights) return null;

  const { label, title, subtitle, items = [], bannerImage } = config.highlights;

  const getEmbedUrl = (url) => {
    if (!url) return '';
    let videoId = '';
    
    if (url.includes('watch?v=')) {
      videoId = url.split('watch?v=')[1].split('&')[0];
    } else if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('embed/')) {
      videoId = url.split('embed/')[1].split('?')[0];
    } else {
      videoId = url; // direct video ID
    }
    
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  };

  return (
    <>
      <div 
        className="inner-page-banner"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${bannerImage || 'images/why-center.jpg'})` }}
      >
        <h1>{label}</h1>
        <p>Home / {label}</p>
      </div>

      <section className="inner-page-content" id="highlights">
        <span className="section-label">{label}</span>
        <h2 className="section-title">{title}</h2>
        <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>
        {subtitle && (
          <p style={{ maxWidth: '850px', margin: '20px auto 30px', fontSize: '.88rem', color: 'var(--text-light)', lineHeight: '1.8', textAlign: 'center' }}>
            {subtitle}
          </p>
        )}

        <div className="highlights-grid">
          {items.map((item, idx) => (
            <div 
              className="video-card reveal" 
              key={idx} 
              style={{ transitionDelay: `${(idx % 3) * 120}ms` }}
              onClick={() => setActiveVideo(item.youtubeUrl)}
            >
              <div className="video-thumbnail-wrap">
                <img src={item.thumbnail} alt={item.title} loading="lazy" />
                <div className="video-play-overlay">
                  <div className="play-icon-circle">
                    <i className="fas fa-play"></i>
                  </div>
                </div>
              </div>
              <div className="video-card-body">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {activeVideo && (
        <div className="video-modal-overlay" onClick={() => setActiveVideo(null)}>
          <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="video-modal-close" onClick={() => setActiveVideo(null)}>
              <i className="fas fa-times"></i>
            </button>
            <iframe 
              src={getEmbedUrl(activeVideo)}
              title="YouTube video player" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
}
