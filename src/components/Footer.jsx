import React from 'react';

export default function Footer({ contactInfo, studentName, copyrightYear }) {
  return (
    <footer id="footer" className="portfolio-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand-info">
            <h3 className="footer-title">{studentName}</h3>
            <p className="footer-desc">
              Student Developer passionate about front-end architecture, user experience, and modern web application development using React & Vite.
            </p>
          </div>

          <div className="footer-contact-details">
            <h4>Contact Info</h4>
            <ul>
              <li>
                <span className="contact-icon">📧</span>
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <span className="contact-icon">📱</span>
                <span>{contactInfo.phone}</span>
              </li>
              <li>
                <span className="contact-icon">📍</span>
                <span>{contactInfo.location}</span>
              </li>
            </ul>
          </div>

          <div className="footer-socials">
            <h4>Connect</h4>
            <div className="social-links">
              <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="social-btn">
                GitHub ↗
              </a>
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="social-btn">
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {copyrightYear} {studentName}. Built with React + Vite. All Rights Reserved.</p>
          <a href="#header" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
