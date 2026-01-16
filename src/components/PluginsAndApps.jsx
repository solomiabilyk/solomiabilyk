import React from 'react';
import './PluginsAndApps.css';

const PluginsAndApps = () => {
    const apps = [
        { name: "iOS App" },
        { name: "Figma Plugin" },
        { name: "Adobe Extension" }
    ];

    return (
        <section className="apps-section">
            <div className="apps-container">
                <h3 className="apps-title">Plugins and Apps</h3>

                <div className="apps-grid">
                    {apps.map((app, index) => (
                        <div key={index} className="app-card">
                            <span>{app.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PluginsAndApps;