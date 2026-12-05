"use client";
import React, { useState, useEffect, useRef } from 'react';
import { useTheme } from 'next-themes';
import { Check, ChevronDown, Sun, Moon } from 'lucide-react';
import { useWindowSize } from '../../hooks/useWindowSize';
import './Navbar.css';

interface NavbarProps {
  onNavigate?: (id: string) => void;
  selectedTourId?: string | null;
}

type AccentTheme = 'green' | 'purple' | 'red' | 'blue';

const ACCENT_THEMES: AccentTheme[] = ['green', 'purple', 'red', 'blue'];
const ACCENT_THEME_LABELS: Record<AccentTheme, string> = {
  green: 'Emerald',
  purple: 'Amethyst',
  red: 'Ruby',
  blue: 'Sapphire',
};

const Navbar: React.FC<NavbarProps> = ({ onNavigate, selectedTourId }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [accentTheme, setAccentTheme] = useState<AccentTheme>('red');
  const [isAccentMenuOpen, setIsAccentMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const accentMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const savedAccent = window.localStorage.getItem('accent-theme');
    if (savedAccent && ACCENT_THEMES.includes(savedAccent as AccentTheme)) {
      setAccentTheme(savedAccent as AccentTheme);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.accentTheme = accentTheme;
    window.localStorage.setItem('accent-theme', accentTheme);
  }, [accentTheme, mounted]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!accentMenuRef.current?.contains(event.target as Node)) setIsAccentMenuOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsAccentMenuOpen(false);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    if (selectedTourId) {
      setActiveSection('');
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }

    const sections = ['hero', 'about', 'services', 'location', 'contact'];
    const observers = sections.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        });
      }, { rootMargin: '-30% 0px -30% 0px' });

      observer.observe(el);
      return observer;
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observers.forEach(o => o?.disconnect());
    };
  }, [selectedTourId]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Tours' },
    { id: 'location', label: 'Location & Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className="navbar-wrapper" ref={navRef} role="navigation" aria-label="Main Navigation">
      <div className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-brand-group">
          <a href="#hero" className="logo nav-logo-anim" onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate('hero');
            }
          }}>
            <span className="logo-wind">WithHuyen</span>
          </a>

        </div>

        <div className="search-container">
          <div className="appearance-controls">
            {mounted && (
              <button
                onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                className="theme-toggle-btn"
                aria-label="Toggle dark mode"
                title="Toggle dark mode"
              >
                {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <div className="accent-theme-picker" ref={accentMenuRef}>
              <button
                type="button"
                className="accent-theme-trigger"
                aria-haspopup="menu"
                aria-expanded={isAccentMenuOpen}
                onClick={() => setIsAccentMenuOpen(open => !open)}
              >
                Theme <ChevronDown size={14} aria-hidden="true" />
              </button>
              {isAccentMenuOpen && (
                <div className="accent-theme-menu" role="menu" aria-label="Choose color theme">
                  {ACCENT_THEMES.map(theme => (
                    <button
                      key={theme}
                      type="button"
                      role="menuitemradio"
                      aria-checked={accentTheme === theme}
                      className={`accent-theme-option${accentTheme === theme ? ' is-active' : ''}`}
                      onClick={() => {
                        setAccentTheme(theme);
                        document.documentElement.dataset.accentTheme = theme;
                        window.localStorage.setItem('accent-theme', theme);
                        setIsAccentMenuOpen(false);
                      }}
                    >
                      <span className="accent-theme-option-name">
                        <span className={`accent-theme-swatch is-${theme}`} aria-hidden="true" />
                        {ACCENT_THEME_LABELS[theme]}
                      </span>
                      {accentTheme === theme && <Check size={15} aria-hidden="true" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="nav-links">
            {navLinks.map(link => (
              <a key={link.id} href={`#${link.id}`} className={`nav-link-item nav-link-anim ${activeSection === link.id ? 'active' : ''}`} onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(link.id);
                }
                setActiveSection(link.id);
                window.history.replaceState(window.history.state || {}, "", `#${link.id}`);
              }}>
                {link.label}
                {activeSection === link.id && <span className="nav-link-indicator" />}
              </a>
            ))}
          </div>
        </div>

        <button
          className={`mobile-menu-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-controls="mobile-nav"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div
        id="mobile-nav"
        role="dialog"
        aria-label="Mobile Navigation"
        aria-hidden={!isMenuOpen}
        className="mobile-nav-overlay"
        style={{ left: isMenuOpen ? 0 : '-100%' }}
      >
        <div className="mobile-nav-header">
          <div className="logo">
            <span className="logo-wind">WithHuyen</span>
          </div>
          <button onClick={closeMenu} className="mobile-nav-close">×</button>
        </div>

        <div className="mobile-nav-content">

          {navLinks.map(link => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="mobile-nav-link"
              style={{ color: activeSection === link.id ? 'var(--color-accent-orange)' : 'var(--color-primary-deep)' }}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate(link.id);
                }
                setActiveSection(link.id);
                if (typeof window !== 'undefined') {
                  window.history.replaceState(window.history.state || {}, "", `#${link.id}`);
                }
                closeMenu();
              }}
            >
              {link.label}
            </a>
          ))}

          {mounted && (
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="theme-toggle-btn"
              style={{ marginTop: '20px', width: '50px', height: '50px' }}
              aria-label="Toggle theme"
            >
              {resolvedTheme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
