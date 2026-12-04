import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';
import { sendTelegramMessage } from '../utils/telegram';

export default function ContactPage() {
  const config = useConfig();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    eventDate: '',
    phone: '',
    city: '',
    message: ''
  });

  if (!config.contact) return null;

  const { label, title, subtitle, mapIframe, bannerImage } = config.contact;
  const brand = config.brand || {};
  const social = config.social || {};

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in required fields.");
      return;
    }

    const messageText = `<b>🔔 New Quotation Inquiry</b>\n\n` +
      `<b>Name:</b> ${formData.name}\n` +
      `<b>Event Date:</b> ${formData.eventDate || 'Not Specified'}\n` +
      `<b>Phone:</b> ${formData.phone}\n` +
      `<b>City:</b> ${formData.city || 'Not Specified'}\n` +
      `<b>Message:</b> ${formData.message || 'None'}`;

    sendTelegramMessage(config, messageText);
    
    // Simulate quote form submission trigger
    setSubmitted(true);
    setFormData({ name: '', eventDate: '', phone: '', city: '', message: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <>
      {/* ── BREADCRUMB BANNER ── */}
      <div 
        className="inner-page-banner"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url(${bannerImage || 'images/why-center.jpg'})` }}
      >
        <h1>{title}</h1>
        <p>Home / {label}</p>
      </div>

      {/* ── CONTACT GRID SECTIONS ── */}
      <section className="contact-page-section">
        <div className="contact-page-inner">
          
          {/* Quote Inquiry Form */}
          <div className="contact-page-form reveal">
            <h3>GET A QUOTE</h3>
            
            {submitted && (
              <div className="contact-success-msg">
                <i className="fas fa-check-circle"></i>
                <span>Success! Your quote inquiry has been submitted. We'll contact you shortly.</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="popup-form">
              <div className="contact-grid-inputs">
                <div className="contact-field-group">
                  <label>Name <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="text" 
                    name="name" 
                    placeholder="Enter name"
                    value={formData.name} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="contact-field-group">
                  <label>Event Date</label>
                  <input 
                    type="date" 
                    name="eventDate" 
                    value={formData.eventDate} 
                    onChange={handleInputChange} 
                  />
                </div>
                <div className="contact-field-group">
                  <label>Phone Number <span style={{ color: 'red' }}>*</span></label>
                  <input 
                    type="tel" 
                    name="phone" 
                    placeholder="Enter phone"
                    value={formData.phone} 
                    onChange={handleInputChange} 
                    required 
                  />
                </div>
                <div className="contact-field-group">
                  <label>City</label>
                  <input 
                    type="text" 
                    name="city" 
                    placeholder="Enter city"
                    value={formData.city} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>
              <div className="contact-field-group full" style={{ marginBottom: '24px' }}>
                <label>Your Message</label>
                <textarea 
                  name="message" 
                  rows="4" 
                  placeholder="Tell us about your event..."
                  value={formData.message} 
                  onChange={handleInputChange}
                ></textarea>
              </div>
              <button type="submit" className="contact-form-submit">
                Submit Message
              </button>
            </form>
          </div>

          {/* Contact Details Card */}
          <div className="contact-info-card reveal">
            <h3>CONTACT INFO</h3>
            <div className="contact-details-list">
              {brand.address && (
                <div className="contact-detail-row">
                  <i className="fas fa-location-dot"></i>
                  <div className="contact-detail-content">
                    <strong>Address:</strong>
                    <p>{brand.address}</p>
                  </div>
                </div>
              )}
              {(brand.phone1 || brand.phone2) && (
                <div className="contact-detail-row">
                  <i className="fas fa-phone"></i>
                  <div className="contact-detail-content">
                    <strong>Phone:</strong>
                    <p>{[brand.phone1, brand.phone2].filter(Boolean).join(' / ')}</p>
                  </div>
                </div>
              )}
              {(brand.email1 || brand.email2) && (
                <div className="contact-detail-row">
                  <i className="fas fa-envelope"></i>
                  <div className="contact-detail-content">
                    <strong>Email:</strong>
                    <p>{[brand.email1, brand.email2].filter(Boolean).join(', ')}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social handles matching styling */}
            <div className="social-icons" style={{ justifyContent: 'flex-start', marginTop: '20px' }}>
              {social.facebook && <a href={social.facebook} target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>}
              {social.instagram && <a href={social.instagram} target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>}
              {social.youtube && <a href={social.youtube} target="_blank" rel="noreferrer"><i className="fab fa-youtube"></i></a>}
              {social.pinterest && <a href={social.pinterest} target="_blank" rel="noreferrer"><i className="fab fa-pinterest-p"></i></a>}
            </div>
          </div>

        </div>
      </section>

      {/* ── MAP EMBED IFRAME ── */}
      {mapIframe && (
        <div className="contact-map-wrap reveal">
          <iframe 
            src={mapIframe} 
            title="Google Maps Location Embed" 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      )}
    </>
  );
}
