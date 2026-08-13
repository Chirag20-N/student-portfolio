import React from 'react';

export default function RepoList({ data, onSelectRepo }) {
  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <p>No public repositories found for this account.</p>
      </div>
    );
  }

  return (
    <div className="projects-grid">
      {data.map((repo) => (
        <div key={repo.id} className="project-card repo-card">
          <div className="project-card-header">
            <span className="project-category-badge">
              {repo.language || 'Code Repository'}
            </span>
            <span className="repo-stars">
              ⭐ {repo.stargazers_count || 0}
            </span>
          </div>

          <h3 className="project-title">{repo.name}</h3>

          <p className="project-desc">
            {repo.description || 'Public GitHub repository showcasing software architecture and clean code.'}
          </p>

          <div className="repo-meta-tags">
            <span className="meta-tag">🍴 {repo.forks_count || 0} Forks</span>
            <span className="meta-tag">📦 {(repo.size / 1024).toFixed(1)} MB</span>
          </div>

          <div className="project-actions repo-actions">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              GitHub Repository ↗
            </a>
            {onSelectRepo && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSelectRepo(repo)}
              >
                Inspect Details
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
