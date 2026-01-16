import React from 'react';
import './Footer.css';

const Footer = () => {
    const sections = [
        {
            title: "Tools",
            links: ["Generate your palettes", "Explore popular palettes", "Extract palette from image", "Contrast checker", "Preview palettes on designs", "Color picker", "Tailwind Colors", "Color Bot"]
        },
        {
            title: "Discover",
            links: ["List of colors", "Browse gradients", "Create a gradient", "Make a gradient palette", "Image converter", "Recolor your own design", "Create a collage", "Browse free fonts", "Font Generator"]
        },
        {
            title: "Apps",
            links: ["iOS App", "Figma Plugin", "Adobe Extension", "Chrome Extension"]
        },
        {
            title: "Company",
            links: ["Pricing", "License", "Terms of service", "Privacy policy", "Cookie policy", "Manage cookies", "Help center", "Advertise", "Affiliate", "Contact", "Feature Requests"]
        }
    ];

    return (
        <footer className="main-footer">
            <div className="footer-container">
                <div className="footer-columns">
                    {sections.map((section, idx) => (
                        <div key={idx} className="footer-column">
                            <h4>{section.title}</h4>
                            <ul>
                                {section.links.map((link, linkIdx) => (
                                    <li key={linkIdx} className="footer-link">{link}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="footer-bottom">
                    <p>
                        © Coolors by <strong>Fabrizio Bianchi</strong>. Let's make something cool!
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;