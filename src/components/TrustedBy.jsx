import React from 'react';
import './TrustedBy.css';

const logos = [
  '/logos/google.svg',
  '/logos/disney.svg',
  '/logos/airbnb.png',
  '/logos/apple.png',
  '/logos/github.png',
  '/logos/netflix.png',
  '/logos/dropbox.png',
  '/logos/microsoft.svg',
];

const TrustedBy = () => {
  return (
    <section className="trusted-by">
      <p className="trusted-title">Trusted by 8+ million creative minds and top companies</p>
      
      <div className="marquee-container">
        <div className="marquee-content">
          {[...logos, ...logos].map((logo, index) => (
            <div className="logo-item" key={index}>
              <img src={logo} alt={`brand-${index}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;