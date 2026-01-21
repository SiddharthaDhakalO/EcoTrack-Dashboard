
import Header from './components/Header'
import StateCard from './components/StateCard'
import { useState } from 'react';
import ImpactHero from './components/ImpactHero';
import './App.css';
import LogActivityForm from './components/LogActivityForm';
import {calculateCarbon} from './assets/Utility/carbonFngine';

interface Activity {
  id: number;
  type: string;
  duration: number;
  carbonProduced: number;
}
// const ECO_STATE =[
//   {id:1, label:"Trees Planted", value:1000, unit:"trees"},
//   {id:2, label:"Carbon Saved", value:500, unit:"kg"},
//   {id:3, label:"Water Conserved", value:2000, unit:"L"},
//   {id:4, label:"Stream Time", value:1500, unit:"mins"},
// ];

function App() {
  const [timeRange, setTimeRange] = useState('Last 30 days');
  const [activities, setActivities] = useState<Activity[]>([]);



  const addActivity = (type: string, duration: number) => {
    const carbonProduced = calculateCarbon(type, duration);

    const newActivity: Activity = {
      id: Date.now(), // Temporary ID
      type,
      duration,
      carbonProduced
    };
    setActivities([...activities, newActivity]);
  };

  const totalCarbon = activities.reduce((sum, act) => sum + act.carbonProduced, 0);
  // const totalDuration = activities.reduce((sum, act) => sum + act.duration, 0);
  return (
    <div>
      <div className='app-container'>
        <Header />
        <main style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <ImpactHero total={totalCarbon} period="This Month" />

          <div style={{ marginBottom: '20px', textAlign: 'center' }}>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ddd' }}
            >
              <option value="Last 7 days">Last 7 days</option>
              <option value="Last 30 days">Last 30 days</option>
              <option value="Last 6 months">Last 6 months</option>
              <option value="Last year">Last year</option>
            </select>
          </div>

          <div className='stats-grid'>
            <StateCard icon="📈" value={activities.length} label="Activities Logged" subtext="+12 this week" trend="↗ 12 this week" />
            <StateCard icon="📊" value="Streaming" label="Highest Impact" subtext="0% of total" trend="↘ 0% of total" />
            <StateCard icon="📉" value="0.00 kg" label="Daily Average" subtext="15% vs last month" trend="↘ 15% vs last month" />
            <StateCard icon="✨" value="1.2 kg" label="Saved This Month" subtext="Great job!" trend="Great job!" />
          </div>

          <div className='insert-activity'>
            <LogActivityForm onAddActivity={addActivity} />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App
