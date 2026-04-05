// Part A – Fetching from Local JSON
// Reads users.json from the public folder using fetch()

import React, { useState, useEffect } from 'react';
import '../styles/Components.css';

function LocalUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // fetch() reads the file from the public folder (no import needed)
    fetch('/users.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner"></div>
        <p className="state-text">Loading local users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container error-state">
        <span className="state-icon">⚠️</span>
        <p className="state-text">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="component-wrapper">
      <div className="component-header">
        <h2 className="component-title">
          <span className="title-icon">📁</span> Local Users
        </h2>
        <p className="component-subtitle">
          Data loaded from <code>public/users.json</code> using <code>fetch()</code>
        </p>
        <span className="count-badge">{users.length} records</span>
      </div>

      <div className="card-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card local-card">
            <div className="user-avatar">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-detail">✉️ {user.email}</p>
              <p className="user-detail">📞 {user.phone}</p>
              <p className="user-detail">💼 {user.role}</p>
              <p className="user-detail">📍 {user.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LocalUserList;
