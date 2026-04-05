// Part B – Fetching from JSONPlaceholder
// Uses fetch() to call https://jsonplaceholder.typicode.com/users

import React, { useState, useEffect } from 'react';
import '../styles/Components.css';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = () => {
    setLoading(true);
    setError(null);

    fetch('https://jsonplaceholder.typicode.com/users')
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
  };

  // Fetch on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner"></div>
        <p className="state-text">Fetching users from JSONPlaceholder...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container error-state">
        <span className="state-icon">⚠️</span>
        <p className="state-text">Error: {error}</p>
        <button className="refresh-btn" onClick={fetchUsers}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="component-wrapper">
      <div className="component-header">
        <h2 className="component-title">
          <span className="title-icon">🌐</span> Users API
        </h2>
        <p className="component-subtitle">
          Data from <code>jsonplaceholder.typicode.com/users</code> using <code>fetch()</code>
        </p>
        <span className="count-badge">{users.length} records</span>
      </div>

      <div className="card-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card api-card">
            <div className="user-avatar api-avatar">
              {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-detail">✉️ {user.email}</p>
              <p className="user-detail">📞 {user.phone}</p>
              <p className="user-detail">🏢 {user.company?.name}</p>
              <p className="user-detail">🌐 {user.website}</p>
              <p className="user-detail">📍 {user.address?.city}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
