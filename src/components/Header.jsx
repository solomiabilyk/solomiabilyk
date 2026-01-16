import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="burger-menu" onClick={toggleMenu}>
        <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
        <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
      </div>

      <div className="header-left">
        <div className="logo" onClick={() => window.location.href = '/'}>
          <img src="https://coolors.co/assets/img/logo.svg" alt="Coolors" />
        </div>
      </div>

      <nav className={`nav-container ${isMenuOpen ? 'nav-open' : ''}`}>
        <button className="nav-btn">Tools</button>
        <button className="nav-btn go-pro">Go Pro</button>
        <div className="divider"></div>
        <div className="nav-btn sign-in">
          {/* Кнопка входу */}
          <Link to="/login" className="btn-signin" style={{ color: 'black', textDecoration: 'none' }}>
            Sign in
          </Link>
        </div>
        <div className="nav-btn sign-up"> 
          {/* Кнопка реєстрації */}
          <Link to="/signup" className="btn-signup" style={{ color: '#ffffff', textDecoration: 'none' }}>
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;