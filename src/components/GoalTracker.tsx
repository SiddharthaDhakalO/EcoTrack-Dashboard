import './GoalTracker.css';
import { useEco } from '../context/EcoContext';

const GoalTracker = ({ totalCarbon }: { totalCarbon: number }) => {
  const { dailyGoal } = useEco();
  const DAILY_BUDGET = dailyGoal;
  const percentage = Math.min((totalCarbon / DAILY_BUDGET) * 100, 100);

  const getStatusColor = () => {
    if (percentage < 50) return '#4caf50'; // Green
    if (percentage < 80) return '#ff9800'; // Orange
    return '#f44336'; // Red
  };

  const getStatusMessage = () => {
    if (totalCarbon > DAILY_BUDGET) {
      return { message: '⚠️ Budget Exceeded! Try to reduce your digital carbon footprint.', type: 'warning' };
    } else if (totalCarbon <= DAILY_BUDGET * 0.25) {
      return { message: '🌟 Excellent! You\'re doing amazing!', type: 'success' };
    } else if (totalCarbon <= DAILY_BUDGET * 0.5) {
      return { message: '✅ Great job! You\'re well on track!', type: 'success' };
    } else if (totalCarbon <= DAILY_BUDGET * 0.75) {
      return { message: '👍 Good progress! Keep it up!', type: 'success' };
    }
    return null;
  };

  const statusMessage = getStatusMessage();

  return (
    <div className="goal-card">
      <h3>📊 Daily Carbon Budget</h3>
      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%`, backgroundColor: getStatusColor() }}
        >
          {percentage > 15 && `${percentage.toFixed(0)}%`}
        </div>
      </div>
      <p>
        <span><strong>{totalCarbon.toFixed(3)} kg</strong> CO₂e used</span>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Goal: {DAILY_BUDGET} kg</span>
      </p>
      {statusMessage && (
        <div className={statusMessage.type === 'warning' ? 'warning' : 'success-message'}>
          {statusMessage.message}
        </div>
      )}
    </div>
  );
};

export default GoalTracker;
