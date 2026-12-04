import React, { useState, useEffect } from 'react';
import { useConfig } from '../hooks/useConfig';
import { sendTelegramMessage } from '../utils/telegram';

export default function ContactPopup() {
  const config = useConfig();
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Only show once per browser session
    if (sessionStorage.getItem('evoke_popup_shown')) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem('evoke_popup_shown', '1');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 350);
  };

  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('popup-overlay')) {
      handleClose();
    }
  };  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, message } = form;
    if (!name || !phone) return alert('Please enter your Name and Contact Number.');

    // Send Telegram Notification
    const telegramText = `<b>📞 New Popup Contact Form Request</b>\n\n` +
      `<b>Name:</b> ${name}\n` +
      `<b>Phone:</b> ${phone}\n` +
      `<b>Message:</b> ${message || 'None'}`;
    sendTelegramMessage(config, telegramText);

    setSubmitted(true);
    setTimeout(() => {
      handleClose();
      setSubmitted(false);
      setForm({ name: '', phone: '', message: '' });
    }, 2000);
  };
  if (!visible) return null;

  // Pick an image from the hero slider or fallback
  const popupImage =
    config.popup?.image ||
    config.hero?.sliderImages?.[0]?.src ||
    'images/hero-center.jpg';

  const brandName = config.brand?.name || 'Evoke Event';

  return (
    <div
      className={`popup-overlay ${closing ? 'closing' : ''}`}
      onClick={handleOverlayClick}
    >
      <div className={`popup-container ${closing ? 'closing' : ''}`}>
        {/* Left — Image */}
        <div className="popup-image">
          <img src={popupImage} alt="Welcome" />
          <div className="popup-image-overlay"></div>
        </div>

        {/* Right — Form */}
        <div className="popup-form-side">
          <button className="popup-close" onClick={handleClose} aria-label="Close">
            <i className="fas fa-times"></i>
          </button>

          <h2 className="popup-title">Welcome to {brandName}.</h2>

          {submitted ? (
            <div className="popup-success">
              <i className="fas fa-check-circle"></i>
              <p>Thank you! We'll get back to you soon.</p>
            </div>
          ) : (
            <form className="popup-form" onSubmit={handleSubmit}>
              <div className="popup-field">
                <label>Name <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </div>
              <div className="popup-field">
                <label>Contact Number <span className="required">*</span></label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  required
                />
              </div>
              <div className="popup-field">
                <label>Message</label>
                <input
                  type="text"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                />
              </div>
              <button type="submit" className="popup-submit">Submit</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
