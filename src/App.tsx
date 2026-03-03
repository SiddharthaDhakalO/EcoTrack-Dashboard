import { useState, useEffect } from 'react';
import Header from './components/Header';
import StateCard from './components/StateCard';
import ImpactHero from './components/ImpactHero';
import './App.css';
import LogActivityForm from './components/LogActivityForm';
import EmissionsChart from './components/EmissionsCharts';
import ActivityTable from './components/ActivityTable';
import RecentUsage from './components/RecentUsage';
import HistoryPage from './components/HistoryPage';
import ProfilePage from './components/Profile/ProfilePage';
import PredictionsTab from './components/PredictionsTab';
import { useEco } from './context/EcoContext';
import AuthContainer from './components/Auth/AuthContainer';
import GoalProgress from './components/GoalProgress';
import CarbonFilter from './components/CarbonFilter';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [filteredActivities, setFilteredActivities] = useState<typeof activities>([]);
  // Use Context for state management
  const { activities, addActivity, clearActivities, deleteActivity, totalCarbon, user, isLoading, dailyGoal } = useEco();

  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Persist Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Initialize filtered activities with all activities
  useEffect(() => {
    setFilteredActivities(activities);
  }, [activities]);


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
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear your entire history?')) {
      clearActivities();
    }
  };

  // Derived Statistics
  const getStats = () => {
    if (activities.length === 0) return {
      dailyAvg: 0,
      mostFrequent: 'None',
      topImpact: 'None',
      autoTracked: 0,
      manualLogged: 0
    };

    const dailyAvg = activities.length > 0
    ? totalCarbon / (new Set(activities.map(a => {
        const timestamp = a.timestamp;
        if (!timestamp) {
          return new Date().toISOString().split('T')[0]; // Use today's date if no timestamp
        } else if (typeof timestamp === 'string') {
          return timestamp.split('T')[0];
        } else {
          return new Date(timestamp).toISOString().split('T')[0];
        }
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

  // Show loading screen
  if (isLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>Loading EcoTrack...</div>;
  }

  // Show login if no user
  if (!user) {
    return <AuthContainer />;
  }

  // Show dashboard if user logged in
  return (
    <div className='app-container'>
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        theme={theme}
        toggleTheme={toggleTheme}
      />
  
      {currentView === 'dashboard' ? (
        <main className="main-content">
          <ImpactHero total={monthlyCarbon} period="This Month" />
          <GoalProgress totalConsumed={totalToday} goal={dailyGoal} />
          
          <CarbonFilter activities={activities} onFilterChange={setFilteredActivities} />

          <div className='stats-grid'>
            <StateCard
              icon="📝"
              value={activities.length}
              label="Activities Logged"
              subtext="Total entries"
              trend="↗ Increasing"
            />
            <StateCard
              icon="🔌"
              value={stats.autoTracked}
              label="Auto-Tracked"
              subtext="From extension"
              trend="✓ Active"
            />
            <StateCard
              icon="⚡"
              value={stats.topImpact}
              label="Highest Impact"
              subtext="Major contributor"
              trend="⚠️ High"
            />
            <StateCard
              icon="📉"
              value={`${stats.dailyAvg.toFixed(2)} kg`}
              label="Daily Average"
              subtext="Est. based on 30d"
              trend="↘ Stable"
            />
          </div>
          <div className="section-header">
      <h2 className="section-title">AI-Powered Insights</h2>
    </div>

    {/* ADD THE PREDICTIONS TAB HERE TO SEE IT ON THE DASHBOARD */}
    <div className="predictions-container" style={{ marginBottom: '2rem' }}>
       <PredictionsTab
         userId={user?.id || ''}
         historicalData={activities.map(a => ({
           date: a.timestamp ? new Date(a.timestamp).toISOString() : new Date().toISOString(),
           actual: a.carbonProduced
         }))}
       />
    </div>
          <div className="section-header">
            <h2 className="section-title">Analytics & Logging</h2>
          </div>

          <div className="dashboard-grid">
            <LogActivityForm onAddActivity={addActivity} />
            <EmissionsChart data={activities} />
          </div>

          <div className="section-header">
            <h2 className="section-title">Recent Usage Timeline</h2>
          </div>
          <RecentUsage activities={activities.slice(0, 10)} onDelete={deleteActivity} />
        </main>
      // ) : currentView === 'predictions' ? (
      //   <main className="main-content">
      //     <ImpactHero total={monthlyCarbon} period="This Month" />
      //     <PredictionsTab
      //       userId={user?.id || ''}
      //       historicalData={activities.map(a => ({
      //         date: a.timestamp ? new Date(a.timestamp).toLocaleDateString() : new Date().toLocaleDateString(),
      //         actual: a.carbonProduced
      //       }))}
      //     />
      //   </main>
      ) : currentView === 'history' ? (
        <HistoryPage activities={activities} onClearHistory={handleClearHistory} onDeleteActivity={deleteActivity} />
      ) : currentView === 'profile' ? (
        <ProfilePage onLogout={() => setCurrentView('dashboard')} />
      ) : (
        <div className="main-content" style={{ padding: '4rem', textAlign: 'center' }}>
          <h2>Community Feature Coming Soon! 🌱</h2>
          <p>Join millions of others in tracking their carbon footprint.</p>
          <button className="btn btn-primary" onClick={() => setCurrentView('dashboard')} style={{ marginTop: '1rem' }}>Back to Dashboard</button>
        </div>
      )}
    </div>
  );
}

export default App;
