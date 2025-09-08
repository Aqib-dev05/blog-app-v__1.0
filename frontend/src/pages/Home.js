import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { postsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getAll();
      setPosts(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load posts. Please try again later.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error">
          {error}
          <button onClick={fetchPosts} className="btn btn-primary">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to Modern Blog</h1>
          <p>
            Discover insightful articles, tutorials, and stories from our community of writers. 
            Stay updated with the latest trends in technology, design, and development.
          </p>
          <Link to="/create" className="btn btn-primary">
            Write Your Story
          </Link>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="featured-posts">
        <div className="container">
          <div className="section-header">
            <h2>Latest Posts</h2>
            <p>Explore our most recent articles and insights</p>
          </div>
          
          {posts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No posts yet</h3>
              <p>Be the first to share your thoughts with the community!</p>
              <Link to="/create" className="btn btn-primary">
                Create First Post
              </Link>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      {posts.length > 0 && (
        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{posts.length}</div>
                <div className="stat-label">Total Posts</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {posts.reduce((total, post) => total + post.readTime, 0)}
                </div>
                <div className="stat-label">Minutes of Content</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">
                  {new Set(posts.map(post => post.author)).size}
                </div>
                <div className="stat-label">Authors</div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
