import React from 'react';

export default function About({ bioData }) {
  const { title, bio, highlights, education } = bioData;

  return (
    <section id="about" className="section about-section">
      <div className="section-header">
        <span className="section-tag">About Me</span>
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">Passionate about building modern web solutions and scalable software.</p>
      </div>

      <div className="about-grid">
        <div className="about-bio-card">
          <h3 className="card-heading">Biography</h3>
          <p className="bio-paragraph">{bio}</p>
          
          <div className="education-box">
            <h4>Education</h4>
            {education.map((edu, idx) => (
              <div key={idx} className="education-item">
                <span className="edu-icon">🎓</span>
                <div>
                  <h5 className="edu-degree">{edu.degree}</h5>
                  <p className="edu-institution">{edu.institution} ({edu.year})</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-stats-grid">
          {highlights.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
