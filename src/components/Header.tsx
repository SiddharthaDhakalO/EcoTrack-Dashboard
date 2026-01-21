import './Header.css';

const Header = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo-icon">🍃</span>
        <span className="logo-text">EcoTrack</span>
      </div>
      
      <div className="nav-center">
        <button className="nav-btn active">Dashboard</button>
        <button className="nav-btn">History</button>
        <button className="nav-btn">Community</button>
      </div>
      
      <div className="nav-right">
        <button className="icon-btn">🌙</button>
        <div className="profile-avatar">JD</div>
      </div>
    </nav>
  );
};

export default Header;