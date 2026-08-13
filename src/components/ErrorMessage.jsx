import React from 'react';

export default function ErrorMessage({ error, onRetry }) {
  return (
    <div className="error-card">
      <div className="error-icon">⚠️</div>
      <h3 className="error-title">Failed to Load Repositories</h3>
      <p className="error-details">{error || 'An unexpected error occurred while connecting to the REST API.'}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary retry-btn" onClick={onRetry}>
          🔄 Try Again
        </button>
      )}
    </div>
  );
}
