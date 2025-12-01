import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="logo">
          <i className="ri-ship-2-fill"></i>
          <span>Smaart cargo</span>
        </Link>

        <button className="mobile-toggle" onClick={toggleMenu}>
          <i className={isOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <div className="nav-links">
            <Link to="/" onClick={toggleMenu}>Home</Link>
            <Link to="/services" onClick={toggleMenu}>Services</Link>
            <Link to="/contact" onClick={toggleMenu}>Contact</Link>
            <Link to="/dashboard" onClick={toggleMenu}>Dashboard</Link>
          </div>

          <div className="auth-buttons">
            <Link to="/quote" className="btn btn-outline" onClick={toggleMenu} style={{ padding: '8px 16px', fontSize: '14px' }}>Get Quote</Link>
            <Link to="/login" className="btn-text" onClick={toggleMenu}>Log In</Link>
            <Link to="/signup" className="btn btn-primary" onClick={toggleMenu}>Sign Up</Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
