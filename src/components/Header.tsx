import './Header.css';
import { useState } from 'react';
import { useEco } from '../context/EcoContext';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: string;
  toggleTheme: () => void;
}

const Header = ({ currentView, onNavigate, theme, toggleTheme }: HeaderProps) => {
  const { user } = useEco();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  const handleProfileClick = () => {
    handleNavClick('profile');
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '◎' },
    { id: 'history', label: 'Carbon Emissions', icon: '◌' },
    { id: 'profile', label: 'Reduction Initiatives', icon: '◍' },
    { id: 'analytics', label: 'Analytics', icon: '◈' },
    { id: 'community', label: 'Generate Reports', icon: '▣' },
    { id: 'support', label: 'Help & Support', icon: '◒' },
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
              <span className="side-nav-icon">{item.icon}</span>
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

        <div className="top-search">
          <span className="search-icon">⌕</span>
          <input type="text" placeholder="Type here to search..." />
        </div>

        <div className="top-actions">
          <button className="icon-btn" title="Notifications">◔</button>
          <button className="icon-btn" title="Messages">◌</button>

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
            {theme === 'light' ? '◐' : '◑'}
          </button>
        </div>
      </header>

      {mobileMenuOpen && <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />}
    </>
  );
};

export default Header;
