// Part C – Fetching from Fake API using Axios
// Calls https://dummyjson.com/posts with Refresh button and category/userId filter

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Components.css';

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterUserId, setFilterUserId] = useState('all');
  const [userIds, setUserIds] = useState([]);

  const fetchPosts = () => {
    setLoading(true);
    setError(null);
    setFilterUserId('all');

    // Using axios to call DummyJSON
    axios
      .get('https://dummyjson.com/posts?limit=30')
      .then((response) => {
        const data = response.data.posts;
        setPosts(data);
        setFilteredPosts(data);

        // Extract unique userIds for the dropdown filter
        const ids = [...new Set(data.map((p) => p.userId))].sort((a, b) => a - b);
        setUserIds(ids);

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch posts');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Apply dropdown filter whenever filterUserId or posts change
  useEffect(() => {
    if (filterUserId === 'all') {
      setFilteredPosts(posts);
    } else {
      setFilteredPosts(posts.filter((p) => p.userId === parseInt(filterUserId)));
    }
  }, [filterUserId, posts]);

  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner fake-spinner"></div>
        <p className="state-text">Loading posts via Axios...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-container error-state">
        <span className="state-icon">⚠️</span>
        <p className="state-text">Error: {error}</p>
        <button className="refresh-btn" onClick={fetchPosts}>🔄 Retry</button>
      </div>
    );
  }

  return (
    <div className="component-wrapper">
      <div className="component-header">
        <h2 className="component-title">
          <span className="title-icon">🛒</span> Fake API Posts
        </h2>
        <p className="component-subtitle">
          Data from <code>dummyjson.com/posts</code> using <code>axios</code>
        </p>
        <span className="count-badge">{filteredPosts.length} posts</span>
      </div>

      {/* Controls: Filter + Refresh */}
      <div className="controls-bar">
        <div className="filter-group">
          <label htmlFor="userId-filter" className="filter-label">
            Filter by User ID:
          </label>
          <select
            id="userId-filter"
            className="filter-select"
            value={filterUserId}
            onChange={(e) => setFilterUserId(e.target.value)}
          >
            <option value="all">All Users</option>
            {userIds.map((id) => (
              <option key={id} value={id}>
                User {id}
              </option>
            ))}
          </select>
        </div>
        <button className="refresh-btn" onClick={fetchPosts}>
          🔄 Refresh
        </button>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="state-container">
          <p className="state-text">No posts found for this filter.</p>
        </div>
      ) : (
        <div className="post-grid">
          {filteredPosts.map((post) => (
            <div key={post.id} className="post-card">
              <div className="post-header">
                <span className="post-id">#{post.id}</span>
                <span className="user-badge">User {post.userId}</span>
              </div>
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
              {post.tags && (
                <div className="post-tags">
                  {post.tags.map((tag) => (
                    <span key={tag} className="post-tag">#{tag}</span>
                  ))}
                </div>
              )}
              <div className="post-reactions">
                <span>👍 {post.reactions?.likes ?? 0}</span>
                <span>👎 {post.reactions?.dislikes ?? 0}</span>
                <span>👁️ {post.views ?? 0} views</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FakePostList;
