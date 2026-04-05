import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import LocalUserList from './components/LocalUserList';
import UserList from './components/UserList';
import FakePostList from './components/FakePostList';
import './styles/App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');

  const renderPage = () => {
    switch (activePage) {
      case 'local':
        return <LocalUserList />;
      case 'users':
        return <UserList />;
      case 'fake':
        return <FakePostList />;
      default:
        return <Dashboard setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo" onClick={() => setActivePage('dashboard')}>
            <span className="logo-icon">📰</span>
            <span className="logo-text">NewsPortal</span>
          </div>
          <nav className="header-nav">
            <button
              className={`nav-btn ${activePage === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActivePage('dashboard')}
            >
              Home
            </button>
            <button
              className={`nav-btn ${activePage === 'local' ? 'active' : ''}`}
              onClick={() => setActivePage('local')}
            >
              Local Users
            </button>
            <button
              className={`nav-btn ${activePage === 'users' ? 'active' : ''}`}
              onClick={() => setActivePage('users')}
            >
              Users API
            </button>
            <button
              className={`nav-btn ${activePage === 'fake' ? 'active' : ''}`}
              onClick={() => setActivePage('fake')}
            >
              Fake Posts
            </button>
          </nav>
        </div>
      </header>

      <main className="app-main">
        {activePage !== 'dashboard' && (
          <button className="back-btn" onClick={() => setActivePage('dashboard')}>
            ← Back to Dashboard
          </button>
        )}
        {renderPage()}
      </main>

      <footer className="app-footer">
        <p>DEPT OF CSE | 24SDCS02 – Full Stack Application Development | Skill-11: React API Integration</p>
      </footer>
    </div>
  );
}

export default App;
