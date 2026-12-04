import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';

export default function AboutUsPage() {
  const config = useConfig();
  const [activeStep, setActiveStep] = useState(0);

  if (!config.about) return null;

  const {
    bannerImage,
    label,
    title,
    paragraphs = [],
    buttonText,
    images = [],
    process = { title: "OUR PROCESS", label: "Planning To Execution", steps: [] },
    founder = { title: "FOUNDER MESSAGE", label: "Evoke Event Co.", name: "Anshul Daharwal", image: "images/about-1.jpg", paragraphs: [] },
    harmony = { title: "HARMONY IN EVENT CRAFTING", label: "EEC By Anshul", approach: "", values: "", vision: "" }
  } = config.about;

  const handleContactClick = (e) => {
    e.preventDefault();
    if (config.brand && config.brand.whatsapp) {
      window.open(`https://web.whatsapp.com/send?phone=${config.brand.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
    } else {
      const contactSec = document.querySelector('#contact');
      if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const processSteps = process.steps || [];

  return (
    <>
      {/* ── BREADCRUMB BANNER ── */}
      <div 
        className="inner-page-banner"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${bannerImage || 'images/why-center.jpg'})` }}
      >
        <h1>ABOUT US</h1>
        <p>Home / About Us</p>
      </div>

      {/* ── WELCOME SECTION ── */}
      <section className="about-welcome-section" id="about-welcome">
        <div className="about-welcome-inner">
          <div className="about-welcome-images reveal">
            {images.slice(0, 2).map((img, idx) => (
              <img key={idx} src={img.src} alt={img.alt || "About Image"} />
            ))}
          </div>
          <div className="about-welcome-text reveal">
            <span className="section-label">{label}</span>
            <h2>{title}</h2>
            <div className="divider" style={{ margin: '0 0 24px' }}><span></span><i className="fas fa-diamond"></i><span></span></div>
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <a href="#contact" className="btn-contact" onClick={handleContactClick}>
              {buttonText || "CONTACT US"}
            </a>
          </div>
        </div>
      </section>

      {/* ── OUR PROCESS SECTION ── */}
      <section className="process-section reveal">
        <span className="section-label">{process.label || "Planning To Execution"}</span>
        <h2 className="section-title">{process.title || "OUR PROCESS"}</h2>
        <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>
        
        {processSteps.length > 0 && (
          <div className="process-timeline-wrap">
            <div className="process-line"></div>
            <div className="process-steps">
              {processSteps.map((step, idx) => (
                <button 
                  key={idx} 
                  className={`process-step-btn ${activeStep === idx ? 'active' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <div className="process-circle">
                    {idx + 1}
                  </div>
                  <span className="process-step-label">{step.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {processSteps[activeStep] && (
          <div className="process-desc-container">
            <p className="process-desc-text" key={activeStep}>
              {processSteps[activeStep].text}
            </p>
          </div>
        )}
      </section>

      {/* ── FOUNDER MESSAGE ── */}
      <section className="founder-section reveal">
        <div className="founder-inner">
          <div className="founder-text">
            <span className="section-label">{founder.label || "Evoke Event Co."}</span>
            <h2 className="section-title" style={{ margin: '0 0 20px', textAlign: 'left' }}>
              {founder.title || "FOUNDER MESSAGE"}
            </h2>
            <div className="divider" style={{ margin: '0 0 24px' }}><span></span><i className="fas fa-diamond"></i><span></span></div>
            {(founder.paragraphs || []).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <span className="founder-signature">— {founder.name || "Anshul Daharwal"}</span>
            <span className="founder-signature-name">Founder & Managing Director</span>
          </div>
          <div className="founder-image-wrap">
            <img src={founder.image || "images/about-1.jpg"} alt={founder.name || "Founder"} />
          </div>
        </div>
      </section>

      {/* ── HARMONY SECTION ── */}
      <section className="harmony-section reveal">
        <span className="section-label">{harmony.label || "EEC By Anshul"}</span>
        <h2 className="section-title">{harmony.title || "HARMONY IN EVENT CRAFTING"}</h2>
        <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>

        <div className="harmony-grid">
          <div className="harmony-col reveal" style={{ transitionDelay: '0ms' }}>
            <h3>OUR APPROACH</h3>
            <p>{harmony.approach}</p>
          </div>
          <div className="harmony-col reveal" style={{ transitionDelay: '100ms' }}>
            <h3>OUR VALUES</h3>
            <p>{harmony.values}</p>
          </div>
          <div className="harmony-col reveal" style={{ transitionDelay: '200ms' }}>
            <h3>OUR VISION</h3>
            <p>{harmony.vision}</p>
          </div>
        </div>
      </section>
    </>
  );
}
