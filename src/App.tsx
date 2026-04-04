import { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import StateCard from './components/StateCard';
import ImpactHero from './components/ImpactHero';
import './App.css';
import LogActivityForm from './components/LogActivityForm';
import EmissionsChart from './components/EmissionsCharts';
import RecentUsage from './components/RecentUsage';
import HistoryPage from './components/HistoryPage';
import ProfilePage from './components/Profile/ProfilePage';
import PredictionsTab from './components/PredictionsTab';
import { useEco } from './context/EcoContext';
import AuthContainer from './components/Auth/AuthContainer';
import GoalProgress from './components/GoalProgress';
import CarbonFilter from './components/CarbonFilter';
import type { Activity } from './types';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [filteredActivities, setFilteredActivities] = useState<Activity[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const { activities, addActivity, clearActivities, deleteActivity, totalCarbon, user, isLoading, dailyGoal } = useEco();

  const searchFilteredActivities = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    if (!normalized) return activities;

    return activities.filter((a) => {
      const content = [
        a.type,
        a.serviceName || '',
        a.source || '',
        String(a.duration),
        String(a.carbonProduced),
      ].join(' ').toLowerCase();

      return content.includes(normalized);
    });
  }, [activities, searchQuery]);

  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    setFilteredActivities(activities);
  }, [activities]);

  useEffect(() => {
    if (currentView === 'history') {
      setFilteredActivities(searchFilteredActivities);
    }
  }, [currentView, searchFilteredActivities]);

  const now = new Date();
  const todayStr = now.toDateString();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const totalToday = activities
    .filter(a => a.timestamp && new Date(a.timestamp).toDateString() === todayStr)
    .reduce((sum, a) => sum + a.carbonProduced, 0);

  const monthlyCarbon = activities
    .filter(a => {
      if (!a.timestamp) return false;
      const d = new Date(a.timestamp);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, a) => sum + a.carbonProduced, 0);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear your entire history?')) {
      clearActivities();
    }
  };

  const getStats = () => {
    if (activities.length === 0) {
      return {
        dailyAvg: 0,
        mostFrequent: 'None',
        topImpact: 'None',
        autoTracked: 0,
        manualLogged: 0
      };
    }

    const dailyAvg = activities.length > 0
      ? totalCarbon / (new Set(activities.map(a => {
          const timestamp = a.timestamp;
          if (!timestamp) return new Date().toISOString().split('T')[0];
          if (typeof timestamp === 'string') return timestamp.split('T')[0];
          return new Date(timestamp).toISOString().split('T')[0];
        })).size || 1)
      : 0;

    const typeCounts: Record<string, number> = {};
    const typeImpact: Record<string, number> = {};
    const autoTracked = activities.filter(a => a.source === 'extension').length;
    const manualLogged = activities.filter(a => a.source === 'manual').length;

    activities.forEach(act => {
      typeCounts[act.type] = (typeCounts[act.type] || 0) + 1;
      typeImpact[act.type] = (typeImpact[act.type] || 0) + act.carbonProduced;
    });

    const mostFrequent = Object.entries(typeCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    const topImpact = Object.entries(typeImpact).reduce((a, b) => a[1] > b[1] ? a : b)[0];

    return { dailyAvg, mostFrequent, topImpact, autoTracked, manualLogged };
  };

  const stats = getStats();

  const scopeOne = monthlyCarbon * 0.15;
  const scopeTwo = monthlyCarbon * 0.21;
  const scopeThree = Math.max(monthlyCarbon - scopeOne - scopeTwo, 0);

  const renderPage = () => {
    if (currentView === 'dashboard') {
      return (
        <main className="main-content">
          <section className="hero-section card">
            <ImpactHero total={monthlyCarbon} period="This Month" />
          </section>

          <section className="scope-breakdown-card card">
            <h3>Scope Breakdown</h3>
            <div className="scope-grid">
              <div>
                <p>Scope 1 - Direct Emissions</p>
                <h4>{scopeOne.toFixed(2)} kg CO2e</h4>
              </div>
              <div>
                <p>Scope 2 - Indirect Emissions</p>
                <h4>{scopeTwo.toFixed(2)} kg CO2e</h4>
              </div>
              <div>
                <p>Scope 3 - Other Indirect Emissions</p>
                <h4>{scopeThree.toFixed(2)} kg CO2e</h4>
              </div>
            </div>
          </section>

          <section className="main-panel card">
            <GoalProgress totalConsumed={totalToday} goal={dailyGoal} />
          </section>

          <CarbonFilter activities={activities} searchQuery={searchQuery} onFilterChange={setFilteredActivities} />

          <div className="stats-grid">
            <StateCard icon="📝" value={filteredActivities.length} label="Activities Logged" subtext="Filtered entries" trend="↗ Updated" />
            <StateCard icon="🔌" value={stats.autoTracked} label="Auto-Tracked" subtext="From extension" trend="✓ Active" />
            <StateCard icon="⚡" value={stats.topImpact} label="Highest Impact" subtext="Major contributor" trend="⚠ High" />
            <StateCard icon="📉" value={`${stats.dailyAvg.toFixed(2)} kg`} label="Daily Average" subtext="Est. based on logs" trend="↘ Stable" />
          </div>

          <section className="dashboard-grid">
            <LogActivityForm onAddActivity={addActivity} />
            <EmissionsChart data={filteredActivities} />
          </section>

          <section className="predictions-container">
            <PredictionsTab
              userId={user?.id || ''}
              historicalData={activities.map(a => ({
                date: a.timestamp ? new Date(a.timestamp).toISOString() : new Date().toISOString(),
                actual: a.carbonProduced
              }))}
            />
          </section>

          <section className="section-header">
            <h2 className="section-title">Recent Usage Timeline</h2>
          </section>
          <RecentUsage activities={filteredActivities.slice(0, 10)} onDelete={deleteActivity} />
        </main>
      );
    }

    if (currentView === 'history') {
      return <HistoryPage activities={searchFilteredActivities} onClearHistory={handleClearHistory} onDeleteActivity={deleteActivity} />;
    }

    if (currentView === 'profile') {
      return <ProfilePage onLogout={() => setCurrentView('dashboard')} />;
    }

    if (currentView === 'analytics') {
      return (
        <main className="main-content">
          <div className="section-header">
            <h2 className="section-title">Analytics</h2>
          </div>
          <CarbonFilter activities={activities} searchQuery={searchQuery} onFilterChange={setFilteredActivities} />
          <div className="card analytics-panel">
            <EmissionsChart data={filteredActivities} />
          </div>
          <div className="predictions-container">
            <PredictionsTab
              userId={user?.id || ''}
              historicalData={activities.map(a => ({
                date: a.timestamp ? new Date(a.timestamp).toISOString() : new Date().toISOString(),
                actual: a.carbonProduced
              }))}
            />
          </div>
        </main>
      );
    }

    return (
      <div className="main-content empty-panel">
        <h2>{currentView === 'support' ? 'Help & Support' : 'Generate Reports'} Coming Soon</h2>
        <p>Current tracking, analytics, and profile features remain fully available.</p>
        <button className="btn btn-primary" onClick={() => setCurrentView('dashboard')}>Back to Dashboard</button>
      </div>
    );
  };

  if (isLoading) {
    return <div className="full-center">Loading EcoTrack...</div>;
  }

  if (!user) {
    return <AuthContainer />;
  }

  return (
    <div className="app-container">
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        theme={theme}
        toggleTheme={toggleTheme}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />
      <div className="content-shell">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
