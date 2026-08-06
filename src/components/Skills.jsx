import React, { useState } from 'react';

export default function Skills({ skills }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Extract unique categories dynamically from skills array prop
  const categories = ['All', ...new Set(skills.map((skill) => skill.category))];

  // Filter skills based on active category
  const filteredSkills = selectedCategory === 'All'
    ? skills
    : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="section skills-section">
      <div className="section-header">
        <span className="section-tag">My Expertise</span>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Dynamically rendered skill stack passed via props.</p>
      </div>

      {/* Category Filters */}
      <div className="skills-filter">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Dynamic Skill Cards Grid */}
      <div className="skills-grid">
        {filteredSkills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <div className="skill-card-header">
              <span className="skill-icon">{skill.icon}</span>
              <span className="skill-category-badge">{skill.category}</span>
            </div>
            
            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-description">{skill.description}</p>
            
            <div className="proficiency-container">
              <div className="proficiency-label">
                <span>Proficiency</span>
                <span className="proficiency-percentage">{skill.proficiency}%</span>
              </div>
              <div className="proficiency-bar">
                <div
                  className="proficiency-fill"
                  style={{ width: `${skill.proficiency}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
