import React, { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import RepoList from '../components/RepoList';

export default function Projects() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [username, setUsername] = useState('Chirag20-N');
  const [activeUser, setActiveUser] = useState('Chirag20-N');

  const [selectedRepo, setSelectedRepo] = useState(null);

  const fallbackRepos = [
    {
      id: 101,
      name: 'Student-Portfolio',
      html_url: 'https://github.com/Chirag20-N/Student-Portfolio',
      description: 'Modern student portfolio built with React, Vite, and React Router.',
      language: 'JavaScript',
      stargazers_count: 5,
      forks_count: 2,
      size: 1420,
      full_name: 'Chirag20-N/Student-Portfolio',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-08-01T12:00:00Z'
    },
    {
      id: 102,
      name: 'Foundify',
      html_url: 'https://github.com/Chirag20-N/Foundify',
      description: 'Lost and found web application platform for campus students.',
      language: 'JavaScript',
      stargazers_count: 8,
      forks_count: 3,
      size: 2540,
      full_name: 'Chirag20-N/Foundify',
      default_branch: 'main',
      open_issues_count: 1,
      created_at: '2024-06-15T10:30:00Z'
    },
    {
      id: 103,
      name: 'SGP',
      html_url: 'https://github.com/Chirag20-N/SGP',
      description: 'Semester Group Project repository for software engineering coursework.',
      language: 'JavaScript',
      stargazers_count: 4,
      forks_count: 1,
      size: 3100,
      full_name: 'Chirag20-N/SGP',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-05-20T14:15:00Z'
    },
    {
      id: 104,
      name: 'Inventory-Master-',
      html_url: 'https://github.com/Chirag20-N/Inventory-Master-',
      description: 'Full-stack inventory management system for stock tracking.',
      language: 'JavaScript',
      stargazers_count: 6,
      forks_count: 2,
      size: 1890,
      full_name: 'Chirag20-N/Inventory-Master-',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-04-10T09:00:00Z'
    },
    {
      id: 105,
      name: 'PizzaDelivery',
      html_url: 'https://github.com/Chirag20-N/PizzaDelivery',
      description: 'Online pizza ordering and delivery management web app.',
      language: 'JavaScript',
      stargazers_count: 7,
      forks_count: 2,
      size: 2150,
      full_name: 'Chirag20-N/PizzaDelivery',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-03-25T16:45:00Z'
    },
    {
      id: 106,
      name: 'Maro-Store-',
      html_url: 'https://github.com/Chirag20-N/Maro-Store-',
      description: 'E-commerce web store application built with modern web tech.',
      language: 'JavaScript',
      stargazers_count: 5,
      forks_count: 1,
      size: 1780,
      full_name: 'Chirag20-N/Maro-Store-',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-02-18T11:20:00Z'
    },
    {
      id: 107,
      name: '1st-Project',
      html_url: 'https://github.com/Chirag20-N/1st-Project',
      description: 'First web development project repository.',
      language: 'HTML / CSS',
      stargazers_count: 3,
      forks_count: 0,
      size: 850,
      full_name: 'Chirag20-N/1st-Project',
      default_branch: 'main',
      open_issues_count: 0,
      created_at: '2024-01-10T08:00:00Z'
    }
  ];

  const fetchRepositories = async (userToFetch = activeUser) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`https://api.github.com/users/${userToFetch}/repos?sort=updated&per_page=10`);
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error(`GitHub user "${userToFetch}" not found.`);
        } else if (response.status === 403) {
          if (userToFetch.toLowerCase() === 'chirag20-n') {
            setData(fallbackRepos);
            return;
          }
          throw new Error('API rate limit reached. Please try again later.');
        } else {
          throw new Error(`HTTP Error status ${response.status}`);
        }
      }

      const repoData = await response.json();
      if (Array.isArray(repoData) && repoData.length > 0) {
        setData(repoData);
      } else if (userToFetch.toLowerCase() === 'chirag20-n') {
        setData(fallbackRepos);
      } else {
        setData([]);
      }
    } catch (err) {
      if (userToFetch.toLowerCase() === 'chirag20-n') {
        setData(fallbackRepos);
      } else {
        setError(err.message || 'Failed to fetch repositories from server.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRepositories(activeUser);
  }, [activeUser]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      setActiveUser(username.trim());
    }
  };

  return (
    <div className="page projects-page section">
      <div className="section-header">
        <span className="section-tag">REST API Integration</span>
        <h2 className="section-title">GitHub Repositories</h2>
      </div>

      <form onSubmit={handleSearchSubmit} className="repo-search-form">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g. facebook, octocat, google)"
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Fetch Repos
          </button>
        </div>
      </form>

      {loading && <Spinner message={`Fetching repositories for "${activeUser}"...`} />}

      {!loading && error && (
        <ErrorMessage
          error={error}
          onRetry={() => fetchRepositories(activeUser)}
        />
      )}

      {!loading && !error && (
        <RepoList
          data={data}
          onSelectRepo={(repo) => setSelectedRepo(repo)}
        />
      )}

      {selectedRepo && (
        <div className="modal-backdrop" onClick={() => setSelectedRepo(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="project-category-badge">{selectedRepo.language || 'Repository'}</span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedRepo(null)}
              >
                ✕
              </button>
            </div>

            <h3 className="modal-title">{selectedRepo.name}</h3>
            <p className="modal-description">
              {selectedRepo.description || 'No description provided for this repository.'}
            </p>

            <div className="modal-details-box">
              <h4>Repository Metadata (REST API Response)</h4>
              <ul className="api-metadata-list">
                <li><strong>Full Name:</strong> {selectedRepo.full_name}</li>
                <li><strong>Default Branch:</strong> {selectedRepo.default_branch}</li>
                <li><strong>Stars:</strong> ⭐ {selectedRepo.stargazers_count}</li>
                <li><strong>Forks:</strong> 🍴 {selectedRepo.forks_count}</li>
                <li><strong>Open Issues:</strong> 🐛 {selectedRepo.open_issues_count}</li>
                <li><strong>Created At:</strong> {new Date(selectedRepo.created_at).toLocaleDateString()}</li>
              </ul>
            </div>

            <div className="modal-footer">
              <a
                href={selectedRepo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                Open on GitHub ↗
              </a>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedRepo(null)}
              >
                Close Overview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
