import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    logout();
    navigate('/');
    toggleMenu();
  };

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
            {!isAuthenticated && <Link to="/" onClick={toggleMenu}>Home</Link>}
            {isAuthenticated && <Link to="/dashboard" onClick={toggleMenu}>Dashboard</Link>}
            <Link to="/services" onClick={toggleMenu}>Services</Link>
            <Link to="/contact" onClick={toggleMenu}>Contact</Link>
          </div>

          <div className="auth-buttons">
            {!isAuthenticated ? (
              <>
                <Link to="/quote" className="btn btn-outline" onClick={toggleMenu} style={{ padding: '8px 16px', fontSize: '14px' }}>Get Quote</Link>
                <Link to="/login" className="btn-text" onClick={toggleMenu}>Log In</Link>
                <Link to="/signup" className="btn btn-primary" onClick={toggleMenu}>Sign Up</Link>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--secondary)', fontSize: '14px' }}>
                  <i className="ri-user-line"></i>
                  <span>{user?.name}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-outline" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  <i className="ri-logout-box-line"></i> Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
