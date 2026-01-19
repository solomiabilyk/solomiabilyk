import React from 'react';
import { ShoppingCart, Search } from 'lucide-react';
import './Header.css'; // Імпортуємо стилі

const Header = () => {
  return (
    <header className="furniture-header">
      {/* Верхні посилання */}
      <div className="top-nav">
        <a href="#">Log in</a>
        <a href="#">Create an account</a>
        <a href="#">Check out</a>
      </div>

      <div className="main-header-content">
        {/* Логотип */}
        <div className="logo-section">
          <h1 className="logo-text">
            Furniture<span className="logo-highlight">Store</span>
          </h1>
          <p className="logo-subtext">The biggest choice on the web</p>
        </div>

        {/* Кошик та Пошук */}
        <div className="header-actions">
          <div className="cart-widget">
            <div className="cart-icon-bg">
              <ShoppingCart size={20} color="white" />
            </div>
            <div className="cart-info">
              <strong>My cart:</strong> 0 item(s) – $0.00
            </div>
          </div>

          <div className="search-container">
            <input
              type="text"
              placeholder="Search store..."
              className="search-input"
            />
            <button className="search-button">
              <Search size={18} color="#999" />
            </button>
          </div>
        </div>
      </div>
      <div className="header-divider"></div>
    </header>
  );
};

export default Header;