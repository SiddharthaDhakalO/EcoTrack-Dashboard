import React from 'react';
import './ProfilePage.css';
import GoalSettings from './GoalSettings';
import { useEco } from '../../context/EcoContext';

interface ProfilePageProps {
  onLogout?: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onLogout }) => {
  const { user, logout, dailyGoal } = useEco();

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout();
      onLogout?.();
    }
  };

  if (!user) {
    return (
      <div className="main-content">
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>Please login to view your profile</p>
        </div>
      </div>
    );
  }

  const weeklyGoal = (dailyGoal * 7).toFixed(2);
  const monthlyGoal = (dailyGoal * 30).toFixed(2);

  return (
    <main className="main-content">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-header-content">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {user.email.charAt(0).toUpperCase()}
              </div>
            </div>
            <div className="profile-user-info">
              <h2>Welcome back!</h2>
              <p>{user.email}</p>
              {/* <p style={{ fontSize: '0.85rem', opacity: 0.85 }}>User ID: {user.id.substring(0, 12)}...</p>
             */}
            </div>
          </div>

          {/* Profile Stats */}
          <div className="profile-stats">
            <div className="stat-item">
              <div className="stat-label">Daily Budget</div>
              <div className="stat-value">{dailyGoal.toFixed(2)} kg</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Weekly Budget</div>
              <div className="stat-value">{weeklyGoal} kg</div>
            </div>
            <div className="stat-item">
              <div className="stat-label">Monthly Budget</div>
              <div className="stat-value">{monthlyGoal} kg</div>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="profile-content">
          {/* Goal Settings */}
          <GoalSettings />

          {/* Account Information */}
          <div className="profile-section">
            <h3 className="profile-section-title">👤 Account Information</h3>
            <div className="profile-info-grid">
              <div className="profile-info-item">
                <div className="info-label">Email Address</div>
                <div className="info-value">{user.email}</div>
              </div>
              <div className="profile-info-item">
                <div className="info-label">User ID</div>
                <div className="info-value">{user.id}</div>
              </div>
              <div className="profile-info-item">
                <div className="info-label">Status</div>
                <div className="info-value" style={{ color: 'var(--primary)' }}>
                  ✅ Active
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <div className="logout-section">
              <button className="logout-btn" onClick={handleLogout}>
                <span>🚪</span>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;
