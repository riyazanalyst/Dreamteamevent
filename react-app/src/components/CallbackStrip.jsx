import React, { useState } from 'react';
import { useConfig } from '../hooks/useConfig';
import { sendTelegramMessage } from '../utils/telegram';

export default function CallbackStrip() {
  const config = useConfig();
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  if (!config.callback) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, phone, message } = form;
    if (!name || !phone) return alert('Please enter your Name and Contact Number.');

    // Send Telegram Notification
    const telegramText = `<b>📞 New Callback Strip Request</b>\n\n` +
      `<b>Name:</b> ${name}\n` +
      `<b>Phone:</b> ${phone}\n` +
      `<b>Message:</b> ${message || 'None'}`;
    sendTelegramMessage(config, telegramText);

    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setForm({ name: '', phone: '', message: '' }); }, 3000);
  };

  return (
    <section className="callback-strip reveal" id="contact">
      <span className="section-label">{config.callback.label}</span>
      <h2 className="section-title">{config.callback.title}</h2>
      <div className="divider"><span></span><i className="fas fa-diamond"></i><span></span></div>
      <p>{config.callback.subtitle}</p>
      <form className="callback-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Name *" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
        <input type="tel" placeholder="Contact Number *" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} required />
        <input type="text" placeholder="Message*" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
        <button type="submit" className="btn-submit">
          {submitted ? '✓ SENT!' : 'SUBMIT'}
        </button>
      </form>
    </section>
  );
}
