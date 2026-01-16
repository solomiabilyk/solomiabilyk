import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AuthLayout.css';

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  return (
    <div className="auth-page">
      <div className="auth-form-side">
        <div className="auth-content">
          <h1>Sign up</h1>
          <p>Create a free account with your email.</p>
          
          <input type="text" placeholder="Full Name" className="auth-input" />
          <input type="email" placeholder="Email" className="auth-input" />
          <div style={{ position: 'relative' }}>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              className="auth-input" 
              style={{ paddingRight: '40px' }} // Місце для іконки
            />
            
            {/* Кнопка-око */}
            <span 
              onClick={togglePasswordVisibility}
              style={{ 
                position: 'absolute', 
                right: '12px', 
                top: '15px', 
                cursor: 'pointer',
                fontSize: '18px',
                userSelect: 'none' // Щоб не виділялося як текст
              }}
            >
              {showPassword ? '👁️' : '🔒'} {/* Змінюємо іконку теж */}
            </span>
        </div>

          <button className="btn-auth btn-primary-auth" style={{ marginTop: '10px' }}>
            Create your free account
          </button>

          <p style={{ marginTop: '20px', fontSize: '14px' }}>
            Already have an account? <Link to="/login" style={{ color: '#2d63ed', fontWeight: 600 }}>Sign in</Link>
          </p>
        </div>

        <div className="footer-text">
          By continuing, you agree to our Terms of Service. Read our Privacy Policy.
        </div>
      </div>
      
      <div 
        className="auth-visual-side" 
        style={{ 
          backgroundImage: `url('/bg.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
      </div>
    </div>
  );
};

export default SignupPage;