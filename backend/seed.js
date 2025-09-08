const mongoose = require('mongoose');
const Post = require('./models/Post');
require('dotenv').config();

const samplePosts = [
  {
    title: "Getting Started with React Hooks",
    content: `React Hooks revolutionized the way we write React components by allowing us to use state and other React features in functional components. In this comprehensive guide, we'll explore the most commonly used hooks and how they can improve your React development experience.

## What are React Hooks?

React Hooks are functions that let you "hook into" React state and lifecycle features from functional components. They were introduced in React 16.8 and have since become the standard way to manage state and side effects in React applications.

## useState Hook

The useState hook is the most fundamental hook in React. It allows you to add state to functional components:

\`\`\`javascript
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## useEffect Hook

The useEffect hook lets you perform side effects in functional components. It's similar to componentDidMount, componentDidUpdate, and componentWillUnmount combined:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

function DataFetcher() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/data')
      .then(response => response.json())
      .then(data => setData(data));
  }, []);

  return <div>{data ? data.message : 'Loading...'}</div>;
}
\`\`\`

## Custom Hooks

You can create your own custom hooks to extract component logic into reusable functions:

\`\`\`javascript
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}
\`\`\`

## Best Practices

1. Only call hooks at the top level of your React function
2. Don't call hooks inside loops, conditions, or nested functions
3. Use multiple useState calls for different pieces of state
4. Use useEffect with proper dependency arrays
5. Create custom hooks for reusable logic

React Hooks have made React development more intuitive and functional. By following these patterns and best practices, you can write cleaner, more maintainable React code.`,
    excerpt: "Learn how to use React Hooks to manage state and side effects in functional components. This comprehensive guide covers useState, useEffect, and custom hooks with practical examples.",
    author: "Sarah Johnson",
    tags: ["React", "JavaScript", "Frontend", "Hooks"],
    readTime: 8
  },
  {
    title: "Building Scalable APIs with Node.js and Express",
    content: `Creating robust and scalable APIs is crucial for modern web applications. In this guide, we'll explore best practices for building APIs with Node.js and Express that can handle high traffic and maintain good performance.

## Project Structure

A well-organized project structure is the foundation of a scalable application:

\`\`\`
src/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
└── config/
\`\`\`

## Error Handling

Implement comprehensive error handling to ensure your API is robust:

\`\`\`javascript
// Error handling middleware
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      details: err.message
    });
  }
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'Something went wrong!'
  });
};
\`\`\`

## Database Optimization

Use proper indexing and query optimization:

\`\`\`javascript
// User schema with indexes
const userSchema = new mongoose.Schema({
  email: { type: String, unique: true, index: true },
  username: { type: String, unique: true, index: true },
  createdAt: { type: Date, index: true }
});
\`\`\`

## Caching Strategy

Implement caching to reduce database load:

\`\`\`javascript
const redis = require('redis');
const client = redis.createClient();

const cacheMiddleware = (duration) => {
  return async (req, res, next) => {
    const key = req.originalUrl;
    const cached = await client.get(key);
    
    if (cached) {
      return res.json(JSON.parse(cached));
    }
    
    res.sendResponse = res.json;
    res.json = (body) => {
      client.setex(key, duration, JSON.stringify(body));
      res.sendResponse(body);
    };
    
    next();
  };
};
\`\`\`

## Security Best Practices

1. Use HTTPS in production
2. Implement rate limiting
3. Validate and sanitize input
4. Use environment variables for secrets
5. Implement proper authentication and authorization

## Performance Monitoring

Monitor your API performance with tools like:

- New Relic
- DataDog
- Custom logging with Winston
- Health check endpoints

Building scalable APIs requires careful planning, proper architecture, and continuous monitoring. By following these practices, you can create APIs that perform well under load and provide a great user experience.`,
    excerpt: "Learn how to build scalable and robust APIs with Node.js and Express. This guide covers project structure, error handling, database optimization, caching, and security best practices.",
    author: "Michael Chen",
    tags: ["Node.js", "Express", "API", "Backend", "Performance"],
    readTime: 12
  },
  {
    title: "Modern CSS Techniques for Better User Experience",
    content: `CSS has evolved significantly over the years, offering powerful new features that can dramatically improve user experience. In this article, we'll explore modern CSS techniques that every developer should know.

## CSS Grid Layout

CSS Grid provides a two-dimensional layout system that's perfect for complex layouts:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  padding: 2rem;
}

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  padding: 1.5rem;
}
\`\`\`

## Flexbox for Component Layout

Flexbox is ideal for one-dimensional layouts and component alignment:

\`\`\`css
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-links {
  display: flex;
  gap: 2rem;
  list-style: none;
}
\`\`\`

## CSS Custom Properties (Variables)

Use CSS custom properties for consistent theming:

\`\`\`css
:root {
  --primary-color: #3b82f6;
  --secondary-color: #64748b;
  --background-color: #f8fafc;
  --text-color: #1e293b;
  --border-radius: 8px;
  --shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.button {
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  padding: 0.75rem 1.5rem;
  box-shadow: var(--shadow);
}
\`\`\`

## Responsive Design with Container Queries

Container queries allow components to respond to their container size:

\`\`\`css
.card-container {
  container-type: inline-size;
}

.card {
  display: flex;
  flex-direction: column;
}

@container (min-width: 400px) {
  .card {
    flex-direction: row;
  }
}
\`\`\`

## Modern Animations

Create smooth animations with CSS transitions and transforms:

\`\`\`css
.button {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  transform: translateY(0);
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.button:active {
  transform: translateY(0);
}
\`\`\`

## Dark Mode Support

Implement dark mode with CSS custom properties:

\`\`\`css
:root {
  --bg-color: #ffffff;
  --text-color: #000000;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg-color: #1a1a1a;
    --text-color: #ffffff;
  }
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  transition: background-color 0.3s ease, color 0.3s ease;
}
\`\`\`

## Performance Optimization

1. Use CSS containment for better performance
2. Minimize repaints and reflows
3. Use transform and opacity for animations
4. Leverage CSS will-change property
5. Optimize critical CSS

Modern CSS techniques can significantly improve both developer experience and user experience. By staying up-to-date with these features, you can create more maintainable and performant stylesheets.`,
    excerpt: "Discover modern CSS techniques that can improve your user experience. Learn about CSS Grid, Flexbox, custom properties, container queries, animations, and dark mode implementation.",
    author: "Emily Rodriguez",
    tags: ["CSS", "Frontend", "Design", "Responsive", "Animation"],
    readTime: 10
  },
  {
    title: "MongoDB Best Practices for Web Applications",
    content: `MongoDB is a powerful NoSQL database that's perfect for modern web applications. However, to get the most out of MongoDB, it's important to follow best practices for schema design, indexing, and query optimization.

## Schema Design Principles

Design your schemas with your application's access patterns in mind:

\`\`\`javascript
// Good: Embed related data that's accessed together
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  profile: {
    bio: String,
    avatar: String,
    location: String
  },
  preferences: {
    theme: { type: String, default: 'light' },
    notifications: { type: Boolean, default: true }
  }
});

// Good: Reference data that's accessed independently
const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});
\`\`\`

## Indexing Strategy

Create indexes based on your query patterns:

\`\`\`javascript
// Single field indexes
userSchema.index({ email: 1 });
userSchema.index({ createdAt: -1 });

// Compound indexes
postSchema.index({ author: 1, createdAt: -1 });
postSchema.index({ tags: 1, published: 1 });

// Text indexes for search
postSchema.index({ title: 'text', content: 'text' });
\`\`\`

## Query Optimization

Write efficient queries to improve performance:

\`\`\`javascript
// Good: Use projection to limit returned fields
const posts = await Post.find({ published: true })
  .select('title excerpt createdAt author')
  .populate('author', 'name')
  .sort({ createdAt: -1 })
  .limit(10);

// Good: Use aggregation for complex queries
const stats = await Post.aggregate([
  { $match: { published: true } },
  { $group: {
    _id: '$author',
    postCount: { $sum: 1 },
    avgReadTime: { $avg: '$readTime' }
  }},
  { $sort: { postCount: -1 } }
]);
\`\`\`

## Data Validation

Implement proper validation at the schema level:

\`\`\`javascript
const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [5, 'Title must be at least 5 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    minlength: [50, 'Content must be at least 50 characters']
  },
  tags: {
    type: [String],
    validate: {
      validator: function(tags) {
        return tags.length <= 5;
      },
      message: 'Cannot have more than 5 tags'
    }
  }
});
\`\`\`

## Connection Management

Configure your MongoDB connection properly:

\`\`\`javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};
\`\`\`

## Error Handling

Implement proper error handling for database operations:

\`\`\`javascript
const createPost = async (postData) => {
  try {
    const post = new Post(postData);
    await post.save();
    return post;
  } catch (error) {
    if (error.name === 'ValidationError') {
      throw new Error('Invalid post data: ' + error.message);
    }
    throw error;
  }
};
\`\`\`

## Security Considerations

1. Use environment variables for connection strings
2. Implement proper authentication and authorization
3. Validate all input data
4. Use parameterized queries to prevent injection
5. Regularly update MongoDB and drivers

## Performance Monitoring

Monitor your MongoDB performance:

\`\`\`javascript
// Enable query profiling
db.setProfilingLevel(2, { slowms: 100 });

// Monitor slow queries
db.system.profile.find().sort({ ts: -1 }).limit(5);
\`\`\`

By following these MongoDB best practices, you can build scalable, performant, and maintainable applications that make the most of MongoDB's capabilities.`,
    excerpt: "Learn MongoDB best practices for web applications including schema design, indexing strategies, query optimization, data validation, and performance monitoring.",
    author: "David Kim",
    tags: ["MongoDB", "Database", "NoSQL", "Performance", "Backend"],
    readTime: 15
  },
  {
    title: "Building Responsive Web Applications with React",
    content: `Creating responsive web applications is essential in today's multi-device world. React provides excellent tools and patterns for building applications that work seamlessly across all screen sizes.

## Mobile-First Approach

Start with mobile design and progressively enhance for larger screens:

\`\`\`css
/* Mobile-first CSS */
.container {
  padding: 1rem;
  max-width: 100%;
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
    max-width: 1200px;
    margin: 0 auto;
  }
}
\`\`\`

## Responsive React Components

Create components that adapt to different screen sizes:

\`\`\`javascript
import React, { useState, useEffect } from 'react';

const useMediaQuery = (query) => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    
    const listener = () => setMatches(media.matches);
    media.addListener(listener);
    
    return () => media.removeListener(listener);
  }, [matches, query]);

  return matches;
};

const ResponsiveComponent = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)');

  return (
    <div className={\`container \${isMobile ? 'mobile' : isTablet ? 'tablet' : 'desktop'}\`}>
      {isMobile ? <MobileLayout /> : <DesktopLayout />}
    </div>
  );
};
\`\`\`

## Flexible Grid Systems

Implement flexible grid systems with CSS Grid and Flexbox:

\`\`\`css
.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}
\`\`\`

## Touch-Friendly Interactions

Design for touch devices:

\`\`\`css
.button {
  min-height: 44px;
  min-width: 44px;
  padding: 12px 24px;
  border-radius: 8px;
  touch-action: manipulation;
}

@media (hover: hover) {
  .button:hover {
    background-color: var(--hover-color);
  }
}
\`\`\`

## Performance Optimization

Optimize for mobile performance:

\`\`\`javascript
import React, { lazy, Suspense } from 'react';

// Lazy load components
const HeavyComponent = lazy(() => import('./HeavyComponent'));

const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </Suspense>
  );
};

// Use React.memo for expensive components
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* expensive rendering */}</div>;
});
\`\`\`

## Progressive Web App Features

Add PWA capabilities:

\`\`\`javascript
// Service worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}
\`\`\`

## Testing Responsive Design

Test your responsive design:

\`\`\`javascript
// Jest test for responsive behavior
import { render, screen } from '@testing-library/react';
import { ResponsiveComponent } from './ResponsiveComponent';

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: query === '(max-width: 768px)',
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
  })),
});

test('renders mobile layout on small screens', () => {
  render(<ResponsiveComponent />);
  expect(screen.getByText('Mobile Layout')).toBeInTheDocument();
});
\`\`\`

## Accessibility Considerations

Ensure your responsive design is accessible:

\`\`\`css
/* Focus indicators for keyboard navigation */
.button:focus {
  outline: 2px solid var(--focus-color);
  outline-offset: 2px;
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .button {
    border: 2px solid currentColor;
  }
}
\`\`\`

## Best Practices

1. Use relative units (rem, em, %) instead of fixed pixels
2. Implement proper viewport meta tag
3. Test on real devices, not just browser dev tools
4. Optimize images for different screen densities
5. Consider network conditions and loading states
6. Use semantic HTML for better accessibility

Building responsive React applications requires careful planning and testing. By following these practices, you can create applications that provide an excellent user experience across all devices.`,
    excerpt: "Learn how to build responsive React applications that work seamlessly across all devices. This guide covers mobile-first design, responsive components, performance optimization, and accessibility.",
    author: "Lisa Wang",
    tags: ["React", "Responsive", "Mobile", "CSS", "Performance"],
    readTime: 11
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/blogapp');
    console.log('Connected to MongoDB');

    // Clear existing posts
    await Post.deleteMany({});
    console.log('Cleared existing posts');

    // Insert sample posts
    await Post.insertMany(samplePosts);
    console.log('Sample posts inserted successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
