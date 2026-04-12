import './Header.css';
import { useState } from 'react';
import { useEco } from '../context/EcoContext';
import type { ReactNode } from 'react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: string;
  toggleTheme: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

const Header = ({ currentView, onNavigate, theme, toggleTheme, searchQuery, onSearchChange }: HeaderProps) => {
  const { user } = useEco();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavGlyph = ({ type }: { type: 'dashboard' | 'emissions' | 'initiative' | 'analytics' | 'report' | 'support' | 'search' | 'bell' | 'message' | 'theme' }) => {
    const paths: Record<string, ReactNode> = {
      dashboard: <path d="M3 11.5h7V3H3v8.5Zm11 9.5h7V13H14v8Zm0-18v6h7V3h-7ZM3 21h7v-5.5H3V21Z" />,
      emissions: <path d="M4 20h16M7 16l3-6 3 4 4-8" />,
      initiative: <path d="M6 19c8.5-1 12-6 12-14C9.5 6 6 10 6 19Zm0 0c3-2.5 5.5-5.5 7.5-9" />,
      analytics: <path d="M4 19h16M7 16V9m5 7V5m5 11v-4" />,
      report: <path d="M8 3h8l4 4v14H8V3Zm8 0v4h4" />,
      support: <path d="M12 20h.01M8.5 9a3.5 3.5 0 1 1 5.4 2.95c-.8.5-1.4 1.1-1.4 2.05v.5" />,
      search: <path d="m20 20-3.8-3.8M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z" />,
      bell: <path d="M15 17H5l1.2-1.5V11a3.8 3.8 0 0 1 7.6 0v4.5L15 17Zm-4 3a1.8 1.8 0 0 0 3.6 0" />,
      message: <path d="M20 6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2v4l3.8-4H18a2 2 0 0 0 2-2V6Z" />,
      theme: <path d="M18 14a6 6 0 1 1-8-8 5 5 0 1 0 8 8Z" />
    };
    return (
      <svg viewBox="0 0 24 24" className="glyph" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[type]}
      </svg>
    );
  };

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const handleProfileClick = () => {
    handleNavClick('profile');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' as const },
    { id: 'history', label: 'Carbon Emissions', icon: 'emissions' as const },
    { id: 'profile', label: 'Reduction Initiatives', icon: 'initiative' as const },
    { id: 'analytics', label: 'Analytics', icon: 'analytics' as const },
    { id: 'community', label: 'Generate Reports', icon: 'report' as const },
    { id: 'support', label: 'Help & Support', icon: 'support' as const },
  ];

  return (
    <>
      <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="brand-block" onClick={() => onNavigate('dashboard')}>
          <img src="/logo.png" alt="EcoTrack Logo" className="logo-icon" />
          <div className="brand-copy">
            <span className="brand-title">EcoTrack</span>
            <span className="brand-subtitle">Solutions</span>
          </div>
        </div>

        <div className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`side-nav-btn ${currentView === item.id ? 'active' : ''}`}
              onClick={() => handleNavClick(item.id)}
            >
              <span className="side-nav-icon"><NavGlyph type={item.icon} /></span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="sidebar-tip">
          <p className="tip-kicker">Did you know that..?</p>
          <p className="tip-text">Using a bike twice a week can save up to 360 kg CO2e per year.</p>
        </div>
      </aside>

      <header className="topbar">
        <button
          className="hamburger-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          title="Toggle menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <div className="top-search-container">
          <div className="top-search">
            <span className="search-icon"><NavGlyph type="search" /></span>
            <input
              type="text"
              placeholder="Search views or activities..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          {searchQuery.trim() !== '' && (
            <div className="search-dropdown card">
              <div className="search-section">
                <p className="search-section-title">Views & Pages</p>
                {navItems
                  .filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map(item => (
                    <div 
                      key={item.id} 
                      className="search-result-item"
                      onClick={() => {
                        handleNavClick(item.id);
                        onSearchChange('');
                      }}
                    >
                      <span className="result-icon"><NavGlyph type={item.icon} /></span>
                      <span>Go to {item.label}</span>
                    </div>
                  ))
                }
              </div>
            </div>
          )}
        </div>

        <div className="top-actions">
          <button className="icon-btn" title="Notifications"><NavGlyph type="bell" /></button>
          <button className="icon-btn" title="Messages"><NavGlyph type="message" /></button>

          {user && (
            <button className="user-pill" onClick={handleProfileClick}>
              <span className="pill-avatar">{user.email.charAt(0).toUpperCase()}</span>
              <span className="pill-text">
                <strong>EcoTrack</strong>
                <small>System Admin</small>
              </span>
            </button>
          )}

          <button
            className="icon-btn"
            onClick={toggleTheme}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <NavGlyph type="theme" />
          </button>
        </div>
      </header>

      {mobileMenuOpen && <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />}
    </>
  );
};

export default Header;
