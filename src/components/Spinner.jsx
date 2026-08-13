import React from 'react';

export default function Spinner({ message = 'Fetching GitHub repositories...' }) {
  return (
    <div className="spinner-container">
      <div className="loading-spinner" />
      <p className="spinner-message">{message}</p>
    </div>
  );
}
