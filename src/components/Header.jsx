import React from 'react';

export default function Header({ siteTitle, studentName, tagline, themeColor, onThemeChange }) {
  // Theme color palette options for testing inline style prop dynamically
  const availableThemes = [
    { name: 'Indigo', color: '#6366f1' },
    { name: 'Emerald', color: '#10b981' },
    { name: 'Violet', color: '#8b5cf6' },
    { name: 'Amber', color: '#f59e0b' },
    { name: 'Cyan', color: '#06b6d4' }
  ];

  return (
    <header
      id="header"
      className="portfolio-header"
      /* Applying theme color prop directly as an inline style */
      style={{
        borderColor: themeColor,
        boxShadow: `0 20px 40px -15px ${themeColor}33`,
        background: `linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)`
      }}
    >
      <div className="header-glow" style={{ backgroundColor: themeColor }} />

      <div className="header-content">
        <div
          className="header-badge"
          style={{
            backgroundColor: `${themeColor}22`,
            color: themeColor,
            borderColor: `${themeColor}44`
          }}
        >
          <span className="badge-pulse" style={{ backgroundColor: themeColor }} />
          Available for Projects & Internships
        </div>

        <h1 className="header-title">
          Hello, I'm <span className="highlight-name" style={{ color: themeColor }}>{studentName}</span>
        </h1>

        <h2 className="header-subtitle">{siteTitle}</h2>

        <p className="header-tagline">{tagline}</p>

        <div className="header-actions">
          <a
            href="#skills"
            className="btn btn-primary"
            style={{
              backgroundColor: themeColor,
              boxShadow: `0 8px 20px -4px ${themeColor}66`
            }}
          >
            Explore My Skills
          </a>
          <a href="#footer" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>

        {/* Theme Picker to dynamically test themeColor prop inline styling */}
        <div className="theme-picker-container">
          <span className="theme-picker-label">Inline Style Theme Prop:</span>
          <div className="theme-picker-buttons">
            {availableThemes.map((theme) => (
              <button
                key={theme.name}
                type="button"
                className={`theme-dot ${themeColor === theme.color ? 'active' : ''}`}
                style={{ backgroundColor: theme.color }}
                onClick={() => onThemeChange(theme.color)}
                title={`Set theme color to ${theme.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
