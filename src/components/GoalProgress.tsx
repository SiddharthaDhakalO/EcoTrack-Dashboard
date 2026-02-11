import React from 'react';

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

  return (
    <div className="goal-card card">
      <h3>Daily Carbon Budget</h3>
      <div className="progress-container">
        <div 
          className="progress-bar" 
          style={{ width: `${percentage}%`, backgroundColor: getColor() }}
        ></div>
      </div>
      <div className="goal-stats">
        <span>{totalConsumed.toFixed(3)} kg used</span>
        <span>Goal: {goal} kg</span>
      </div>
      {percentage >= 100 && <p className="limit-alert">⚠️ You have reached your daily limit!</p>}
    </div>
  );
};

export default GoalProgress;