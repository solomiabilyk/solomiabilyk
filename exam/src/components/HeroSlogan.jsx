import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HoverColorLetters } from './AnimatedText/hoverColorLetters';
import './HeroSlogan.css';

const HeroSlogan = () => {
  const navigate = useNavigate();
  const rainbowColors = ['#e95d5dff', '#f6bb81ff', '#f8f874ff', '#84f784ff', '#8888f4ff', '#c895edff', '#8bdfedff'];
  
  return (
    <section className="hero-slogan-section">
      <div className="slogan-container">
        <HoverColorLetters 
          text="Make something colorful!" 
          defaultColor="#e0e0e0" 
          colors={rainbowColors} 
        />
      </div>
    </section>
  );
};

export default HeroSlogan;