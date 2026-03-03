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

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => onNavigate('dashboard')} style={{ cursor: 'pointer' }}>
        <img src="/logo.png" alt="EcoTrack Logo" className="logo-icon" />
        <span className="logo-text">EcoTrack</span>
      </div>

      <div className={`nav-center ${mobileMenuOpen ? 'mobile-open' : ''}`}>
        <button
          className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => handleNavClick('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`nav-btn ${currentView === 'history' ? 'active' : ''}`}
          onClick={() => handleNavClick('history')}
        >
          History
        </button>
        <button
          className={`nav-btn ${currentView === 'community' ? 'active' : ''}`}
          onClick={() => handleNavClick('community')}
        >
          Community
        </button>
      </div>

      <div className="nav-right">
        <button
          className="icon-btn"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        <button
          className="hamburger-menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          title="Toggle menu"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        {user && (
          <div className="user-profile-dropdown">
            <button 
              className="profile-avatar" 
              onClick={handleProfileClick}
              title="View profile"
            >
              {user.email.charAt(0).toUpperCase()}
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;