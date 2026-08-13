import React, { useState, useEffect } from 'react';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');

  const [apiOnline, setApiOnline] = useState(true);

  const API_URL = 'http://localhost:5000/tasks';

  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP Error status ${response.status}`);
      }
      const result = await response.json();
      setTasks(result.data || []);
      setApiOnline(true);
    } catch (err) {
      setApiOnline(false);
      setError('Could not connect to Express REST API server at http://localhost:5000. Make sure "npm run server" is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTitle.trim(),
          description: newDescription.trim()
        })
      });

      if (!response.ok) {
        throw new Error('Failed to create task.');
      }

      const result = await response.json();
      setTasks((prev) => [...prev, result.data]);
      setNewTitle('');
      setNewDescription('');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleComplete = async (taskId, currentCompletedStatus) => {
    try {
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          completed: !currentCompletedStatus
        })
      });

      if (!response.ok) {
        throw new Error('Failed to update task status.');
      }

      const result = await response.json();
      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? result.data : task))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      const response = await fetch(`${API_URL}/${taskId}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Failed to delete task.');
      }

      setTasks((prev) => prev.filter((task) => task.id !== taskId));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="page tasks-page section">
      <div className="section-header">
        <span className="section-tag">Practical 4</span>
        <h2 className="section-title">Building a RESTful API with Node.js and Express</h2>
        <p className="section-subtitle">
          Task Management System backend architecture with Express Router, Request Logger Middleware, and Global Error Handler.
        </p>
        <div className={`api-status-badge ${apiOnline ? 'online' : 'offline'}`}>
          <span className="status-dot" />
          {apiOnline ? 'REST API Online (http://localhost:5000)' : 'REST API Offline'}
        </div>
      </div>

      <div className="architecture-card" style={{
        background: 'rgba(30, 41, 59, 0.7)',
        border: '1px solid var(--accent-default)',
        borderRadius: '12px',
        padding: '1.25rem',
        marginBottom: '2rem',
        fontFamily: 'monospace',
        fontSize: '0.875rem'
      }}>
        <h4 style={{ color: 'var(--accent-default)', marginBottom: '0.75rem', fontFamily: 'inherit' }}>
          📌 Practical 4 Architecture Diagram
        </h4>
        <pre style={{ color: '#e2e8f0', margin: 0, overflowX: 'auto', background: '#0f172a', padding: '1rem', borderRadius: '8px' }}>
{`Client (Postman/Browser)
  │
  ▼
[Logging Middleware] (requestLogger: timestamp, method, url)
  │
  ▼
Express Router (taskRouter)
  ├── GET    /tasks       → getAllTasks (Status 200)
  ├── GET    /tasks/:id   → getTaskById (Status 200 / 404)
  ├── POST   /tasks       → createTask (Status 201 / 400)
  ├── PUT    /tasks/:id   → updateTask (Status 200 / 404)
  └── DELETE /tasks/:id   → deleteTask (Status 200 / 404)
  │
  ▼
[Global Error Handler] (globalErrorHandler: Status 500)`}
        </pre>
      </div>

      <form onSubmit={handleCreateTask} className="task-create-form">
        <div className="form-group">
          <label htmlFor="task-title">Task Title</label>
          <input
            type="text"
            id="task-title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Enter new task title..."
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-desc">Task Description</label>
          <input
            type="text"
            id="task-desc"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            placeholder="Enter task description (optional)..."
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block">
          ➕ Add Task (POST /tasks)
        </button>
      </form>

      {loading && <Spinner message="Connecting to Express REST API server..." />}

      {!loading && error && (
        <ErrorMessage error={error} onRetry={fetchTasks} />
      )}

      {!loading && !error && (
        <div className="task-list-container">
          <h3 className="task-list-title">Tasks ({tasks.length})</h3>
          
          {tasks.length === 0 ? (
            <p className="empty-state">No tasks found. Create one above!</p>
          ) : (
            <div className="tasks-grid">
              {tasks.map((task) => (
                <div key={task.id} className={`task-card ${task.completed ? 'completed' : ''}`}>
                  <div className="task-card-header">
                    <span className="task-id-badge">ID #{task.id}</span>
                    <button
                      type="button"
                      className="task-delete-btn"
                      onClick={() => handleDeleteTask(task.id)}
                      title="Delete task (DELETE /tasks/:id)"
                    >
                      🗑️
                    </button>
                  </div>

                  <h4 className="task-title">{task.title}</h4>
                  <p className="task-desc">{task.description || 'No description provided.'}</p>

                  <div className="task-card-footer">
                    <button
                      type="button"
                      className={`task-toggle-btn ${task.completed ? 'btn-completed' : 'btn-pending'}`}
                      onClick={() => handleToggleComplete(task.id, task.completed)}
                    >
                      {task.completed ? '✅ Completed (PUT)' : '⏳ Mark Complete (PUT)'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
