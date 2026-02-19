import React from 'react';
import './GoalProgress.css';
import { useEco } from '../context/EcoContext';

interface Props {
  totalConsumed: number;
  goal: number;
}

const GoalProgress: React.FC<Props> = ({ totalConsumed, goal }) => {
  const percentage = Math.min((totalConsumed / goal) * 100, 100);
  
  // Determine color based on usage
  const getColor = () => {
    if (percentage > 90) return '#ef4444'; // Red (Danger)
    if (percentage > 70) return '#f59e0b'; // Orange (Warning)
    return '#10b981'; // Green (Safe)
  };

  const getStatusMessage = () => {
    if (totalConsumed > goal) {
      return { message: '⚠️ Budget Exceeded!', type: 'warning' };
    } else if (percentage <= 25) {
      return { message: '🌟 Excellent progress!', type: 'success' };
    } else if (percentage <= 50) {
      return { message: '✅ Great job!', type: 'success' };
    } else if (percentage <= 75) {
      return { message: '👍 Good progress!', type: 'success' };
    }
    return null;
  };

  const statusMessage = getStatusMessage();

  return (
    <div className="goal-card">
      <h3>💰 Daily Carbon Budget</h3>
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%`, backgroundColor: getColor() }}
        ></div>
      </div>
      
      <div className="goal-stats">
        <span>{totalConsumed.toFixed(3)} kg used</span>
        <span>Goal: {goal.toFixed(2)} kg</span>
      </div>

      {statusMessage && (
        <div className={statusMessage.type === 'warning' ? 'warning' : 'success-message'}>
          {statusMessage.message}
        </div>
      )}
    </div>
  );
};

export default GoalProgress;