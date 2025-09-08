import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { postsAPI } from '../services/api';
import './CreatePost.css';

const CreatePost = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    author: '',
    tags: '',
    featuredImage: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Process tags
      const tagsArray = formData.tags
        .split(',')
        .map(tag => tag.trim())
        .filter(tag => tag.length > 0);

      // Calculate read time (rough estimate: 200 words per minute)
      const wordCount = formData.content.split(/\s+/).length;
      const readTime = Math.max(1, Math.ceil(wordCount / 200));

      // Auto-generate excerpt if not provided
      const excerpt = formData.excerpt || 
        formData.content.substring(0, 200).replace(/[#*`]/g, '') + '...';

      const postData = {
        ...formData,
        tags: tagsArray,
        readTime,
        excerpt,
        author: formData.author || 'Anonymous'
      };

      const response = await postsAPI.create(postData);
      navigate(`/post/${response.data._id}`);
    } catch (err) {
      setError('Failed to create post. Please try again.');
      console.error('Error creating post:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePreview = () => {
    // Simple preview functionality
    const previewWindow = window.open('', '_blank', 'width=800,height=600');
    const previewContent = `
      <html>
        <head>
          <title>Preview: ${formData.title}</title>
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; }
            h1 { color: #1e293b; margin-bottom: 1rem; }
            .meta { color: #64748b; margin-bottom: 2rem; }
            .content { white-space: pre-wrap; }
            .tags { margin-top: 2rem; }
            .tag { background: #f1f5f9; padding: 0.25rem 0.75rem; border-radius: 9999px; margin-right: 0.5rem; font-size: 0.875rem; }
          </style>
        </head>
        <body>
          <h1>${formData.title || 'Untitled Post'}</h1>
          <div class="meta">
            By ${formData.author || 'Anonymous'} • ${Math.ceil(formData.content.split(/\s+/).length / 200)} min read
          </div>
          <div class="content">${formData.content}</div>
          ${formData.tags ? `<div class="tags">${formData.tags.split(',').map(tag => `<span class="tag">${tag.trim()}</span>`).join('')}</div>` : ''}
        </body>
      </html>
    `;
    previewWindow.document.write(previewContent);
  };

  return (
    <div className="create-post">
      <div className="container">
        <div className="form-container">
          <header className="form-header">
            <h1>Create New Post</h1>
            <p>Share your thoughts and ideas with the community</p>
          </header>

          {error && (
            <div className="error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="post-form">
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter a compelling title for your post"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="excerpt" className="form-label">
                Excerpt
              </label>
              <textarea
                id="excerpt"
                name="excerpt"
                value={formData.excerpt}
                onChange={handleChange}
                className="form-textarea"
                rows="3"
                placeholder="Brief description of your post (auto-generated if left empty)"
              />
            </div>

            <div className="form-group">
              <label htmlFor="content" className="form-label">
                Content *
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                className="form-textarea"
                rows="15"
                placeholder="Write your post content here. You can use basic markdown formatting like **bold**, *italic*, and `code`."
                required
              />
              <div className="form-help">
                Word count: {formData.content.split(/\s+/).filter(word => word.length > 0).length} words
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="author" className="form-label">
                  Author
                </label>
                <input
                  type="text"
                  id="author"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Your name (defaults to Anonymous)"
                />
              </div>

              <div className="form-group">
                <label htmlFor="tags" className="form-label">
                  Tags
                </label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={formData.tags}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="React, JavaScript, Tutorial (comma-separated)"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="featuredImage" className="form-label">
                Featured Image URL
              </label>
              <input
                type="url"
                id="featuredImage"
                name="featuredImage"
                value={formData.featuredImage}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/image.jpg"
              />
              {formData.featuredImage && (
                <div className="image-preview">
                  <img 
                    src={formData.featuredImage} 
                    alt="Preview" 
                    className="preview-image"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={handlePreview}
                className="btn btn-secondary"
                disabled={!formData.title || !formData.content}
              >
                Preview
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading || !formData.title || !formData.content}
              >
                {loading ? 'Publishing...' : 'Publish Post'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
