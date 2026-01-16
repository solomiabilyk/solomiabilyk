import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import TrustedBy from '../components/TrustedBy';
import ColorOfTheDay from '../components/ColorOfTheDay';
import ToolsGrid from '../components/ToolsGrid';
import UsefulResources from '../components/UsefulResources';
import PluginsAndApps from '../components/PluginsAndApps';
import HeroSlogan from '../components/HeroSlogan';
import Footer from '../components/Footer';
// Тут пізніше додамо інші компоненти (TrustedBy, FeatureGrid тощо)

const MainPage = () => {
  return (
    <div className="main-page">
      <Header />
      <main style={{ paddingTop: '64px' }}> 
        <HeroSection />
        <TrustedBy />
        <ColorOfTheDay />
        <ToolsGrid />
        <UsefulResources />
        <PluginsAndApps />
        <HeroSlogan />
      </main>
      <Footer />
    </div>
  );
};

export default MainPage;