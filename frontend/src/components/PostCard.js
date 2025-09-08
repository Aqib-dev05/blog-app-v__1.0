import React from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <article className="post-card">
      <div className="post-card-image-container">
        <img 
          src={post.featuredImage} 
          alt={post.title}
          className="post-card-image"
          loading="lazy"
        />
      </div>
      
      <div className="post-card-content">
        <div className="post-card-meta">
          <div className="post-card-author">
            {post.author}
          </div>
          <div className="post-card-read-time">
            {post.readTime} min read
          </div>
        </div>
        
        <h3 className="post-card-title">
          <Link to={`/post/${post._id}`}>
            {post.title}
          </Link>
        </h3>
        
        <p className="post-card-excerpt">
          {post.excerpt}
        </p>
        
        {post.tags && post.tags.length > 0 && (
          <div className="post-card-tags">
            {post.tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="tag">
                {tag}
              </span>
            ))}
            {post.tags.length > 3 && (
              <span className="tag tag-more">
                +{post.tags.length - 3}
              </span>
            )}
          </div>
        )}
        
        <div className="post-card-footer">
          <span className="post-date">
            {formatDate(post.createdAt)}
          </span>
          <Link 
            to={`/post/${post._id}`} 
            className="btn btn-outline btn-sm"
          >
            Read More
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;
