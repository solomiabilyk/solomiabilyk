import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HoverColorLetters } from './AnimatedText/hoverColorLetters';
import './HeroSection.css';
import { getRandomPalette } from '../utils/colorUtils';

const HeroSection = () => {
  const navigate = useNavigate();
  const rainbowColors = ['#e95d5dff', '#f6bb81ff', '#f8f874ff', '#84f784ff', '#8888f4ff', '#c895edff', '#8bdfedff'];
  
  // Палітра, що змінюється щосекунди
  const [palette, setPalette] = useState(['#f89b86ff', '#a7f4b5ff', '#96a7f5ff', '#ea9defff', '#9ef7f1ff']);

  const getRandomColor = () => `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`;

  useEffect(() => {
    const interval = setInterval(() => {
        setPalette(getRandomPalette(5));
    }, 1000);
    return () => clearInterval(interval);
}, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-title-wrapper">
          <HoverColorLetters 
            text="The super fast color palettes generator!" 
            defaultColor="#111" 
            colors={rainbowColors} 
          />

          {/* Нахилена картинка */}
          <div className="slanted-image-container">
            <img 
                src="/and_much_more.svg" 
                alt="And much more" 
                className="slanted-photo" 
            />
          </div>
        </div>
        
        <p className="hero-description">
          Create the perfect palette or get inspired by <br />thousands of beautiful color schemes.
        </p>

        <div className="hero-btns">
          <button className="btn-primary" onClick={() => navigate('/generator')}>
            Start the Generator!
          </button>
          <button className="btn-secondary">Explore 10M+ Palettes</button>
        </div>
      </div>

      <div className="hero-visuals">
        {/* Динамічна палітра */}
        <div className="dynamic-palette">
          {palette.map((color, index) => (
            <div key={index} className="palette-strip" style={{ backgroundColor: color }}></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;