import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <span className="brand-icon">📝</span>
            Modern Blog
          </Link>
          
          <div className="navbar-links">
            <Link 
              to="/" 
              className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/create" 
              className={`navbar-link ${location.pathname === '/create' ? 'active' : ''}`}
            >
              Write Post
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
