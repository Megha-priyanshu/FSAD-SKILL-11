import React from 'react';
import '../styles/Dashboard.css';

function Dashboard({ setActivePage }) {
  const cards = [
    {
      id: 'local',
      icon: '📁',
      title: 'Local Users',
      description: 'Fetch and display user data from a local JSON file inside the public folder using the Fetch API.',
      tag: 'Fetch + Local JSON',
      color: '#2563eb',
    },
    {
      id: 'users',
      icon: '🌐',
      title: 'Users API',
      description: 'Retrieve real user data from JSONPlaceholder public REST API using the Fetch API with error handling.',
      tag: 'Fetch + JSONPlaceholder',
      color: '#059669',
    },
    {
      id: 'fake',
      icon: '🛒',
      title: 'Fake API Posts',
      description: 'Load product/post data from DummyJSON using Axios, with category filtering and refresh functionality.',
      tag: 'Axios + DummyJSON',
      color: '#dc2626',
    },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-hero">
        <h1 className="hero-title">React API Integration</h1>
        <p className="hero-subtitle">
          Skill #11 — Fetching Data Using Fetch API, Axios &amp; Local JSON
        </p>
        <div className="hero-badges">
          <span className="badge">useState</span>
          <span className="badge">useEffect</span>
          <span className="badge">fetch()</span>
          <span className="badge">axios</span>
          <span className="badge">Local JSON</span>
        </div>
      </div>

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div
            key={card.id}
            className="dash-card"
            style={{ '--card-accent': card.color }}
            onClick={() => setActivePage(card.id)}
          >
            <div className="card-icon">{card.icon}</div>
            <div className="card-content">
              <h2 className="card-title">{card.title}</h2>
              <p className="card-desc">{card.description}</p>
              <span className="card-tag">{card.tag}</span>
            </div>
            <div className="card-arrow">→</div>
          </div>
        ))}
      </div>

      <div className="dashboard-info">
        <h3>About This Skill</h3>
        <p>
          This project demonstrates how frontend React applications interact with different data sources:
          local JSON files, public REST APIs (JSONPlaceholder), and fake/mock APIs (DummyJSON). 
          Components use <code>useState</code> and <code>useEffect</code> hooks for lifecycle management,
          with loading states, error handling, filtering, and refresh functionality.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
