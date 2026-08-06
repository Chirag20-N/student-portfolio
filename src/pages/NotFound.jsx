import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page not-found-page section">
      <div className="not-found-card">
        <div className="not-found-glitch">404</div>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-desc">
          Oops! The route you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          ← Return to Home
        </Link>
      </div>
    </div>
  );
}
