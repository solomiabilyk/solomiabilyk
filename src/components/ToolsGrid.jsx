import React from 'react';
import './ToolsGrid.css';

const tools = [
  {
    title: 'Palette Generator',
    description: 'Create beautiful color schemes in seconds with the worldwide loved palette tool. Just hit the spacebar!',
    linkText: 'START THE GENERATOR',
    bgColor: '#e6faff',
    color: '#00d2ff', 
    className: 'tool-palette'
  },
  {
    title: 'Explore Palettes',
    description: 'Get inspired by thousands of beautiful color schemes. Search by colors, styles, topics or hex values.',
    linkText: 'EXPLORE 10M+ PALETTES',
    bgColor: '#ebf1ff',
    color: '#3d78f1', 
    className: 'tool-explore'
  },
  {
    title: 'Image Picker',
    description: 'Extract beautiful colors from your photos and turn them into palettes for your projects.',
    linkText: 'LAUNCH THE IMAGE PICKER',
    bgColor: '#f5e9f7',
    color: '#9c27b0', 
    className: 'tool-image'
  },
  {
    title: 'Contrast Checker',
    description: 'Calculate the contrast ratio of text and background colors to make your content more accessible.',
    linkText: 'TRY THE CONTRAST CHECKER',
    bgColor: '#fdeef4',
    color: '#e91e63', 
    className: 'tool-contrast'
  },
  {
    title: 'Palette Visualizer',
    description: 'Preview your colors on real designs to see how they look in context before using them in your projects.',
    linkText: 'PREVIEW YOUR PALETTES',
    bgColor: '#ffefee',
    color: '#f44336', 
    className: 'tool-visualizer'
  },
  {
    title: 'Color Picker',
    description: 'Get useful color information like meanings, hex values, and accessibility insights.',
    linkText: 'LAUNCH THE COLOR PICKER',
    bgColor: '#fff5e6',
    color: '#ff9800', 
    className: 'tool-picker'
  },
  {
    title: 'Tailwind Colors',
    description: 'Preview Tailwind CSS colors on real designs to see how they look in context before using them in your projects.',
    linkText: 'GET YOUR TAILWIND COLORS',
    color: '#a9711c', 
    bgColor: '#fff9c4', 
    className: 'tool-tailwind'
  },
  {
    title: 'Color Bot',
    description: 'Chat with our AI-powered Color Bot, ask questions and get color suggestions for your projects.',
    linkText: 'CHAT WITH COLOR BOT',
    color: '#388e3c', 
    bgColor: '#e8f5e9',  
    className: 'tool-bot'
  }
];

const ToolsGrid = () => {
  return (
    <section className="tools-section">
      <h2 className="tools-main-title">OUR TOOLS, LOVED BY MILLIONS</h2>
      <div className="tools-grid">
        {tools.map((tool, index) => (
          <div 
            key={index} 
            className={`tool-card ${tool.className}`}
            style={{ 
                '--tool-color': tool.color,
                '--tool-bg-color': tool.bgColor
            }} 
          >
            <div className="tool-content">
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
            </div>
            <div className="tool-footer">
              <span>{tool.linkText}</span>
              <span className="arrow">→</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ToolsGrid;