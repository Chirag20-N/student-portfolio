import React, { useState } from 'react';

export default function Contact({ contactInfo }) {
  // useState variable for controlled form input management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // useState for form submission feedback toast
  const [submitted, setSubmitted] = useState(false);

  const MAX_CHAR_LIMIT = 500;

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > MAX_CHAR_LIMIT) {
      return; // Enforce hard limit
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="page contact-page section">
      <div className="section-header">
        <span className="section-tag">Get In Touch</span>
        <h2 className="section-title">Contact Me</h2>
        <p className="section-subtitle">
          Interactive controlled form powered by React <code>useState</code> with live character counting.
        </p>
      </div>

      <div className="contact-grid">
        {/* Contact Information Sidebar */}
        <div className="contact-info-card">
          <h3>Contact Details</h3>
          <p className="contact-intro">
            Have a project in mind or want to collaborate? Send me a message using the form or reach out directly!
          </p>

          <div className="contact-item">
            <span className="contact-item-icon">📧</span>
            <div>
              <span className="contact-item-label">Email</span>
              <a href={`mailto:${contactInfo.email}`} className="contact-item-value">
                {contactInfo.email}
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

        {/* Controlled Contact Form */}
        <div className="contact-form-card">
          {submitted ? (
            <div className="form-success-box">
              <span className="success-icon">🎉</span>
              <h3>Message Received!</h3>
              <p>
                Thank you, <strong>{formData.name}</strong>! Your message has been sent successfully.
              </p>
              <button type="button" className="btn btn-primary" onClick={handleReset}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="controlled-form">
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
                />
              </div>

              {/* Message Input with Live Character Counter */}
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
                />
                
                {/* Live Character Count Requirement */}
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

              {/* Real-time Controlled State Output Preview */}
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

              <button type="submit" className="btn btn-primary btn-block">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
