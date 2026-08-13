import React, { useState } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function Contact({ contactInfo }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(null);

  const MAX_CHAR_LIMIT = 500;

  const targetEmail = contactInfo?.email || 'nakumchirag21@gmail.com';

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_CHAR_LIMIT) {
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSending(true);
    setError(null);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message,
          _subject: `📩 New Message on Portfolio from ${formData.name}`,
          _template: 'table'
        })
      });

      const result = await response.json();

      if (response.ok || result.success === 'true' || result.success === true) {
        setSubmitted(true);
      } else {
        throw new Error(result.message || 'Failed to send message via mail service.');
      }

      try {
        await fetch('http://localhost:5000/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } catch (backendErr) {
      }
    } catch (err) {
      console.error('Email dispatch error:', err);
      setError(`Unable to send automatically: ${err.message}. You can send directly using your mail app.`);
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
    setError(null);
  };

  const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;

  return (
    <div className="page contact-page section">
      <div className="section-header">
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Send a message directly to <strong>{targetEmail}</strong>.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info-card">
          <h3>Contact Details</h3>
          <p className="contact-intro">
            Have a project in mind or want to collaborate? Send me a message using the form or reach out directly!
          </p>

          <div className="contact-item">
            <span className="contact-item-icon">📧</span>
            <div>
              <span className="contact-item-label">Email</span>
              <a href={`mailto:${targetEmail}`} className="contact-item-value">
                {targetEmail}
              </a>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">📱</span>
            <div>
              <span className="contact-item-label">Phone</span>
              <span className="contact-item-value">{contactInfo.phone}</span>
            </div>
          </div>

          <div className="contact-item">
            <span className="contact-item-icon">📍</span>
            <div>
              <span className="contact-item-label">Location</span>
              <span className="contact-item-value">{contactInfo.location}</span>
            </div>
          </div>
        </div>

        <div className="contact-form-card">
          {submitted ? (
            <div className="form-success-box">
              <span className="success-icon">🎉</span>
              <h3>Message Sent Successfully!</h3>
              <p>
                Thank you, <strong>{formData.name}</strong>! Your message has been sent to <strong>{targetEmail}</strong>.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleReset}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="controlled-form">
              {error && (
                <div style={{ marginBottom: '1rem' }}>
                  <ErrorMessage error={error} />
                  <a
                    href={mailtoUrl}
                    className="btn btn-secondary btn-block"
                    style={{ marginTop: '0.75rem', textAlign: 'center', display: 'block' }}
                  >
                    ✉️ Open Email App to Send Directly
                  </a>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  disabled={sending}
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                  disabled={sending}
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project inquiry / Internship / General"
                  disabled={sending}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                  disabled={sending}
                />
                
                <div className="char-counter-bar">
                  <span className={`char-counter ${formData.message.length >= MAX_CHAR_LIMIT ? 'limit-reached' : ''}`}>
                    Live Character Count: <strong>{formData.message.length}</strong> / {MAX_CHAR_LIMIT}
                  </span>
                  <div className="char-progress-bar">
                    <div
                      className="char-progress-fill"
                      style={{
                        width: `${(formData.message.length / MAX_CHAR_LIMIT) * 100}%`,
                        backgroundColor: formData.message.length >= MAX_CHAR_LIMIT ? '#ef4444' : 'var(--accent-default)'
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="live-preview-box">
                <span className="live-preview-tag">Real-Time State Preview:</span>
                <p>
                  <strong>Sender:</strong> {formData.name || '<i>Awaiting input...</i>'}
                </p>
                <p>
                  <strong>Email:</strong> {formData.email || '<i>Awaiting input...</i>'}
                </p>
                <p>
                  <strong>Message Preview:</strong> {formData.message || '<i>Awaiting input...</i>'}
                </p>
              </div>

              <button type="submit" className="btn btn-primary btn-block" disabled={sending}>
                {sending ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Spinner size="small" /> Sending to {targetEmail}...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

