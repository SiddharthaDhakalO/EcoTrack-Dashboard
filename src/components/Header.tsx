import './Header.css';
import { useEco } from '../context/EcoContext';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  theme: string;
  toggleTheme: () => void;
}

const Header = ({ currentView, onNavigate, theme, toggleTheme }: HeaderProps) => {
  const { user, logout } = useEco();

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

        {user && (
          <div className="user-profile-dropdown">
            <button className="profile-avatar" title={user.email}>
              {user.email.charAt(0).toUpperCase()}
            </button>
            <div className="profile-dropdown-content">
              <div className="profile-info">
                <div className="profile-avatar-large">
                  {user.email.charAt(0).toUpperCase()}
                </div>
                <div className="profile-details">
                  <p className="profile-email">{user.email}</p>
                  <p className="profile-id">ID: {user.id.substring(0, 8)}...</p>
                </div>
              </div>
              <div className="profile-divider"></div>
              <button onClick={logout} className="btn-logout">
                <span>🚪</span>
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Header;