import './Header.css';



interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: string;
  toggleTheme: () => void;
}

const Header = ({ currentView, onNavigate, theme, toggleTheme }: HeaderProps) => {
  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => onNavigate('dashboard')} style={{ cursor: 'pointer' }}>
        <span className="logo-icon">🍃</span>
        <span className="logo-text">EcoTrack</span>
      </div>

      <div className="nav-center">
        <button
          className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
          onClick={() => onNavigate('dashboard')}
        >
          Dashboard
        </button>
        <button
          className={`nav-btn ${currentView === 'history' ? 'active' : ''}`}
          onClick={() => onNavigate('history')}
        >
          History
        </button>
        <button
          className={`nav-btn ${currentView === 'extension' ? 'active' : ''}`}
          onClick={() => onNavigate('extension')}
        >
          🔌 Extension
        </button>
        <button
          className={`nav-btn ${currentView === 'community' ? 'active' : ''}`}
          onClick={() => onNavigate('community')}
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
        <div className="profile-avatar">JD</div>
      </div>
    </nav>
  );
};

export default Header;