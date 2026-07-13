import React, { useEffect, useState } from 'react';
import { Eye, Moon, Sun } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onResetAnalysis?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onResetAnalysis }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Check initial theme preferences
  useEffect(() => {
    const savedTheme = localStorage.getItem('lucidlens-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      document.documentElement.setAttribute('data-theme', 'dark');
      setTheme('dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      setTheme('light');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('lucidlens-theme', 'dark');
      setTheme('dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('lucidlens-theme', 'light');
      setTheme('light');
    }
  };

  const handleNavClick = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'analyze' && onResetAnalysis) {
      onResetAnalysis(); // Clear current analysis to show the landing page input
    }
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        <div className="navbar-left" onClick={() => handleNavClick('analyze')}>
          <div className="logo-icon-wrapper">
            <Eye className="logo-icon" strokeWidth={2.2} />
          </div>
          <span className="logo-text">LucidLens</span>
        </div>

        <nav className="navbar-right">
          <ul className="nav-links">
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'analyze' ? 'active' : ''}`}
                onClick={() => handleNavClick('analyze')}
              >
                Analyze
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'examples' ? 'active' : ''}`}
                onClick={() => setActiveTab('examples')}
              >
                Examples
              </button>
            </li>
            <li>
              <button 
                className={`nav-link-btn ${activeTab === 'about' ? 'active' : ''}`}
                onClick={() => setActiveTab('about')}
              >
                About
              </button>
            </li>
          </ul>

          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? (
              <Moon size={18} strokeWidth={2.2} />
            ) : (
              <Sun size={18} strokeWidth={2.2} />
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
