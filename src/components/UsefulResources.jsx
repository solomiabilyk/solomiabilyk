import React from 'react';
import './UsefulResources.css';

const UsefulResources = () => {
    const resources = [
        {
            title: "Color Names",
            desc: "Browse and search through a comprehensive list of color names to find the perfect shade for your project."
        },
        {
            title: "Free Fonts",
            desc: "Discover and collect beautiful free fonts for your designs from our curated list of typography resources."
        },
        {
            title: "Collage Maker",
            desc: "Create stylish collages by combining your photos and palettes in seconds."
        },
        {
            title: "Browse Gradients",
            desc: "Explore beautiful gradients for your projects or create your own gradient with the Gradient Maker."
        },
        {
            title: "Gradient Palette",
            desc: "Create a gradient palette between two colors and export it in various formats."
        },
        {
            title: "Image Converter",
            desc: "Convert images to different formats with ease."
        }
    ];

    return (
        <section className="resources-section">
            <div className="resources-container">
                
                <h3 className="resources-title">More Useful Resources</h3>

                <div className="resources-grid">
                    {resources.map((res, index) => (
                        <div key={index} className="resource-card">
                            <h4>{res.title}</h4>
                            <p>{res.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UsefulResources;