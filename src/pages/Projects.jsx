import React, { useState } from 'react';

export default function Projects() {
  // useState variable 1 for toggling UI visibility (Modal / Details expansion)
  const [selectedProject, setSelectedProject] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');

  const projectsList = [
    {
      id: 1,
      title: 'Student Portfolio Platform',
      category: 'React & Vite',
      description: 'A modular, high-performance student portfolio built with React Router, custom components, and dynamic inline styling.',
      details: 'Features multi-page client routing, real-time controlled form validation, dark/light theme switching, and responsive glassmorphic cards.',
      techStack: ['React', 'Vite', 'CSS3', 'React Router'],
      demoUrl: '#',
      githubUrl: 'https://github.com'
    },
    {
      id: 2,
      title: 'Smart Learning Management Dashboard',
      category: 'Full Stack',
      description: 'Interactive analytics platform for tracking student course progression, assignment submissions, and grade distribution.',
      details: 'Built with React hooks, REST APIs, Chart.js for data visualization, and custom authentication middleware.',
      techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
      demoUrl: '#',
      githubUrl: 'https://github.com'
    },
    {
      id: 3,
      title: 'Sprite Animation Engine',
      category: 'JavaScript & HTML5 Canvas',
      description: 'Custom 2D sprite animation rendering engine with frame control, speed toggling, and sprite sheet slicing.',
      details: 'Pure vanilla JavaScript implementation showcasing collision detection, requestAnimationFrame loops, and interactive sprite state changes.',
      techStack: ['JavaScript (ES6)', 'HTML5 Canvas', 'CSS3'],
      demoUrl: '#',
      githubUrl: 'https://github.com'
    },
    {
      id: 4,
      title: 'DevNexus Collaborative Platform',
      category: 'Full Stack',
      description: 'Developer community portal with real-time code snippet sharing, discussion threads, and project showcases.',
      details: 'Integrated WebSockets for live chat, GitHub OAuth sign-in, and Markdown editor support.',
      techStack: ['React', 'TypeScript', 'Tailwind', 'Firebase'],
      demoUrl: '#',
      githubUrl: 'https://github.com'
    }
  ];

  const categories = ['All', 'React & Vite', 'Full Stack', 'JavaScript & HTML5 Canvas'];

  const filteredProjects = filterCategory === 'All'
    ? projectsList
    : projectsList.filter((p) => p.category === filterCategory);

  return (
    <div className="page projects-page section">
      <div className="section-header">
        <span className="section-tag">Portfolio Showcase</span>
        <h2 className="section-title">My Projects</h2>
        <p className="section-subtitle">Demonstration of interactive UI visibility toggle state using React useState.</p>
      </div>

      {/* Category Filter */}
      <div className="skills-filter">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Cards Grid */}
      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-card-header">
              <span className="project-category-badge">{project.category}</span>
            </div>
            
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            
            <div className="project-tech-tags">
              {project.techStack.map((tech, idx) => (
                <span key={idx} className="tech-tag">{tech}</span>
              ))}
            </div>

            <div className="project-actions">
              {/* Button triggering useState UI visibility toggle */}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setSelectedProject(project)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Controlled UI Visibility Modal using useState */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="project-category-badge">{selectedProject.category}</span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
              >
                ✕
              </button>
            </div>
            
            <h3 className="modal-title">{selectedProject.title}</h3>
            <p className="modal-description">{selectedProject.description}</p>
            
            <div className="modal-details-box">
              <h4>Project Features & Technical Architecture</h4>
              <p>{selectedProject.details}</p>
            </div>

            <div className="project-tech-tags">
              {selectedProject.techStack.map((tech, idx) => (
                <span key={idx} className="tech-tag highlight">{tech}</span>
              ))}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedProject(null)}
              >
                Close Project Overview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
