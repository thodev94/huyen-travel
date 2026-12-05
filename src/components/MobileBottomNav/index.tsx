"use client";
import React, { useState, useEffect } from 'react';

interface MobileBottomNavProps {
  onNavigate?: (id: string) => void;
}

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState('hero');

  useEffect(() => {
    const updateActiveTab = () => {
      // Keep this list in the same order as the page sections.
      const sections = ['hero', 'about', 'services', 'location', 'contact'];
      const activeLine = window.innerHeight * 0.38;
      let currentSection = 'hero';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= activeLine) {
          currentSection = section;
        }
      }
      setActiveTab(currentSection);
    };

    const handleScroll = () => {
      updateActiveTab();
    };
    
    // Sync the active item on load without briefly hiding the menu.
    updateActiveTab();
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (id: string) => {
    setActiveTab(id);
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    if (typeof window !== 'undefined') {
      window.history.replaceState(window.history.state || {}, "", `#${id}`);
    }
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      
      {/* Home Tab */}
      <button type="button" className={`nav-item ${activeTab === 'hero' ? 'active' : ''}`} onClick={() => handleNav('hero')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        <span>Home</span>
      </button>

      {/* Guide / About Tab */}
      <button type="button" className={`nav-item ${activeTab === 'about' ? 'active' : ''}`} onClick={() => handleNav('about')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
        <span>Profile</span>
      </button>

      {/* Tours Tab */}
      <button type="button" className={`nav-item ${activeTab === 'services' ? 'active' : ''}`} onClick={() => handleNav('services')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 7h18l-2 13H5L3 7z"></path>
          <path d="M8 7a4 4 0 0 1 8 0M3 11h18"></path>
        </svg>
        <span>Tours</span>
      </button>

      {/* Reviews Tab */}
      <button type="button" className={`nav-item ${activeTab === 'location' ? 'active' : ''}`} onClick={() => handleNav('location')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3z"></path>
        </svg>
        <span>Reviews</span>
      </button>

      {/* Contact Tab */}
      <button type="button" className={`nav-item ${activeTab === 'contact' ? 'active' : ''}`} onClick={() => handleNav('contact')}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
        <span>Contact</span>
      </button>

    </nav>
  );
};

export default MobileBottomNav;
