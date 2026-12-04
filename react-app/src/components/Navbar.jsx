import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';

export default function Navbar({ currentView, setCurrentView }) {
  const config = useConfig();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCtaClick = () => {
    if (config.brand && config.brand.whatsapp) {
      window.open(`https://web.whatsapp.com/send?phone=${config.brand.whatsapp.replace(/[^0-9]/g, '')}`, '_blank');
    }
  };

  const handleLinkClick = (e, href, label) => {
    setMenuOpen(false);
    const isHighlights = 
      href === '#highlights' || 
      href === '#event-highlights' || 
      href === '#planning' ||
      href === '#event-planning' ||
      (href && (href.toLowerCase().includes('highlights') || href.toLowerCase().includes('planning'))) ||
      (label && (label.toLowerCase().includes('highlights') || label.toLowerCase().includes('planning')));
    
    const isAbout = 
      href === '#about' || 
      href === '#about-us' || 
      (href && href.toLowerCase().includes('about')) ||
      (label && label.toLowerCase().includes('about'));

    const isOurWork = 
      href === '#our-work' || 
      href === '#work' || 
      (href && href.toLowerCase().includes('work')) ||
      (label && label.toLowerCase().includes('work'));

    const isContact = 
      href === '#contact' || 
      href === '#contact-us' || 
      (href && href.toLowerCase().includes('contact')) ||
      (label && label.toLowerCase().includes('contact'));

    if (isHighlights) {
      e.preventDefault();
      setCurrentView('highlights');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (isAbout) {
      e.preventDefault();
      setCurrentView('about');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (isOurWork) {
      e.preventDefault();
      setCurrentView('work');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (isContact) {
      e.preventDefault();
      setCurrentView('contact');
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      if (currentView !== 'home') {
        e.preventDefault();
        setCurrentView('home');
        if (href && href.startsWith('#') && href !== '#') {
          setTimeout(() => {
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }
      }
    }
  };

  return (
    <>
      {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>}
      <nav>
        <div className="nav-logo" onClick={() => handleLinkClick(window.event, '#')} style={{ cursor: 'pointer' }}>
          <span className="logo-name">{config.brand?.name || 'Evoke Event'}</span>
          <span className="logo-sub">{config.brand?.tagline || '& Wedding Planners'}</span>
        </div>
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {config.navLinks?.map((link, idx) => (
            <li key={idx}>
              <a href={link.href} onClick={(e) => handleLinkClick(e, link.href, link.label)}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="nav-cta" onClick={handleCtaClick}>
            {config.navCta}
          </button>
          <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <i className={menuOpen ? "fas fa-times" : "fas fa-bars"}></i>
          </div>
        </div>
      </nav>
    </>
  );
}
