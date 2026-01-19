import React from 'react';
import { Link } from 'react-router-dom';
import './AuthLayout.css';

const LoginPage = () => {
  return (
    <div className="auth-page">
      <div className="auth-form-side">
        <div className="auth-content">
          <h1>Hello!</h1>
          <p>Use your email or another service to continue <br /> with Coolors.</p>
          
          <button className="btn-auth btn-social">
            <span>G</span> Continue with Google
          </button>
          <button className="btn-auth btn-social">
            <span></span> Continue with Apple
          </button>

          <div className="divider">OR</div>

          <button className="btn-auth btn-primary-auth">
            <Link to="/signup" style={{ color: 'white', fontWeight: 600 }}>Continue with email</Link>
          </button>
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

export default LoginPage;