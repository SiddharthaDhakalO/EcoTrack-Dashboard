import React, { useState } from 'react';
import { useEco } from '../../context/EcoContext';
import './Auth.css';

const AuthContainer = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, register } = useEco();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
      } else {
        await register(formData.username, formData.email, formData.password);
        setIsLogin(true);
        setError('Registration successful! Please login.');
        setFormData({ username: '', email: '', password: '' });
      }
    } catch (err: any) {
      // Enhanced error messaging
      let errorMessage = '';

      if (err.response?.data) {
        // Handle ASP.NET Identity error format
        if (err.response.data.errors) {
          // Array of validation errors
          const errors = Object.values(err.response.data.errors).flat();
          errorMessage = Array.isArray(errors) ? errors.join(' ') : String(errors[0]);
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data.title) {
          errorMessage = err.response.data.title;
        } else if (typeof err.response.data === 'string') {
          errorMessage = err.response.data;
        }
      }

      // Fallback to generic messages
      if (!errorMessage) {
        if (err.response?.status === 401) {
          errorMessage = isLogin
            ? 'Invalid email or password. Please check your credentials and try again.'
            : 'Registration failed. Please try again.';
        } else if (err.response?.status === 400) {
          errorMessage = isLogin
            ? 'Invalid login request. Please check your email and password.'
            : 'Invalid registration data. Please ensure all fields are filled correctly.';
        } else if (err.response?.status === 500) {
          errorMessage = 'Server error occurred. Please try again later.';
        } else if (err.message === 'Network Error') {
          errorMessage = 'Cannot connect to server. Please ensure the API is running.';
        } else {
          errorMessage = isLogin
            ? 'Login failed. Please check your credentials.'
            : 'Registration failed. Please try again.';
        }
      }

      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-background">
        <div className="auth-blob blob-1"></div>
        <div className="auth-blob blob-2"></div>
        <div className="auth-blob blob-3"></div>
      </div>

      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <div className="auth-logo">
              <span className="auth-logo-icon">🍃</span>
              <h1 className="auth-logo-text">EcoTrack</h1>
            </div>
            <p className="auth-subtitle">
              {isLogin ? 'Welcome back! Track your carbon footprint.' : 'Join us in making the planet greener.'}
            </p>
          </div>

          <div className="auth-tabs">
            <button
              type="button"
              className={`auth-tab ${isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(true);
                setError('');
                setShowPassword(false);
                setFormData({ username: '', email: '', password: '' });
              }}
            >
              Login
            </button>
            <button
              type="button"
              className={`auth-tab ${!isLogin ? 'active' : ''}`}
              onClick={() => {
                setIsLogin(false);
                setError('');
                setShowPassword(false);
                setFormData({ username: '', email: '', password: '' });
              }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  className="form-input"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  className="form-input password-input"
                />
                <button
                  type="button"
                  className="password-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {error && (
              <div className={`auth-message ${error.includes('successful') ? 'success' : 'error'}`}>
                {error}
              </div>
            )}

            <button type="submit" className="auth-submit-btn" disabled={isLoading}>
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  {isLogin ? 'Logging in...' : 'Creating account...'}
                </>
              ) : (
                <>{isLogin ? 'Login' : 'Create Account'}</>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p className="auth-footer-text">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              <button
                type="button"
                className="auth-toggle-link"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                  setShowPassword(false);
                  setFormData({ username: '', email: '', password: '' });
                }}
              >
                {isLogin ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </div>
        </div>

        <div className="auth-features">
          <h3 className="features-title">Why EcoTrack?</h3>
          <div className="feature-item">
            <span className="feature-icon">📊</span>
            <div>
              <h4>Real-time Tracking</h4>
              <p>Monitor your carbon footprint as you browse</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🔌</span>
            <div>
              <h4>Browser Extension</h4>
              <p>Automatic tracking with our Chrome extension</p>
            </div>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🌱</span>
            <div>
              <h4>Make an Impact</h4>
              <p>Join thousands reducing their digital carbon footprint</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;
