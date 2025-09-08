import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postsAPI } from '../services/api';
import './PostDetail.css';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      setLoading(true);
      const response = await postsAPI.getById(id);
      setPost(response.data);
      setError(null);
    } catch (err) {
      setError('Post not found or failed to load.');
      console.error('Error fetching post:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatContent = (content) => {
    // Simple markdown-like formatting
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code>$1</code>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/\n/g, '<br>');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading post...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="error-container">
        <div className="error">
          <h2>Oops! Post not found</h2>
          <p>{error || 'The post you\'re looking for doesn\'t exist.'}</p>
          <Link to="/" className="btn btn-primary">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">Post</span>
        </nav>

        {/* Post Header */}
        <header className="post-header">
          <h1 className="post-title">{post.title}</h1>
          
          <div className="post-meta">
            <div className="post-author">
              <span className="author-avatar">👤</span>
              <span>{post.author}</span>
            </div>
            <div className="post-date">
              {formatDate(post.createdAt)}
            </div>
            <div className="post-read-time">
              <span className="read-time-icon">⏱️</span>
              {post.readTime} min read
            </div>
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="post-tags">
              {post.tags.map((tag, index) => (
                <span key={index} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Featured Image */}
        {post.featuredImage && (
          <div className="post-image-container">
            <img 
              src={post.featuredImage} 
              alt={post.title}
              className="post-featured-image"
            />
          </div>
        )}

        {/* Post Content */}
        <article className="post-content">
          <div 
            className="post-body"
            dangerouslySetInnerHTML={{ 
              __html: `<p>${formatContent(post.content)}</p>` 
            }}
          />
        </article>

        {/* Post Footer */}
        <footer className="post-footer">
          <div className="post-actions">
            <Link to="/" className="btn btn-secondary">
              ← Back to Posts
            </Link>
            <Link to="/create" className="btn btn-primary">
              Write Your Own
            </Link>
          </div>
          
          <div className="post-share">
            <span className="share-label">Share this post:</span>
            <div className="share-buttons">
              <button 
                className="share-btn"
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard!');
                }}
                title="Copy link"
              >
                🔗
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PostDetail;
