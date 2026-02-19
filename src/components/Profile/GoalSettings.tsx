import React, { useState } from 'react';
import './GoalSettings.css';
import { useEco } from '../../context/EcoContext';

interface GoalSettingsProps {
  onGoalUpdate?: () => void;
}

const GoalSettings: React.FC<GoalSettingsProps> = ({ onGoalUpdate }) => {
  const { dailyGoal, updateGoal } = useEco();
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [goalValue, setGoalValue] = useState(dailyGoal.toString());
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  // Calculate budgets based on period
  const calculateBudgets = (dailyValue: number) => {
    return {
      daily: dailyValue,
      weekly: dailyValue * 7,
      monthly: dailyValue * 30,
    };
  };

  const currentBudgets = calculateBudgets(dailyGoal);
  const budgets = calculateBudgets(parseFloat(goalValue) || 0);

  const handleSave = async () => {
    const newGoal = parseFloat(goalValue);

    if (isNaN(newGoal) || newGoal <= 0) {
      setMessage({
        type: 'error',
        text: '❌ Please enter a valid positive number',
      });
      return;
    }

    // Convert to daily goal based on period
    let dailyGoalValue = newGoal;
    if (period === 'weekly') {
      dailyGoalValue = newGoal / 7;
    } else if (period === 'monthly') {
      dailyGoalValue = newGoal / 30;
    }

    setLoading(true);
    try {
      await updateGoal(dailyGoalValue);
      setMessage({
        type: 'success',
        text: `✅ Budget updated! ${period.charAt(0).toUpperCase() + period.slice(1)} goal set to ${newGoal.toFixed(2)} kg CO₂e`,
      });
      setTimeout(() => {
        setMessage(null);
        onGoalUpdate?.();
      }, 2000);
    } catch (error) {
      setMessage({
        type: 'error',
        text: '❌ Failed to update budget. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodChange = (newPeriod: 'daily' | 'weekly' | 'monthly') => {
    setPeriod(newPeriod);
    // Convert current goal to the new period
    const currentDaily = parseFloat(goalValue) || dailyGoal;
    const newValue = newPeriod === 'daily'
      ? currentDaily
      : newPeriod === 'weekly'
        ? currentDaily * 7
        : currentDaily * 30;
    setGoalValue(newValue.toFixed(2));
  };

  const handleReset = () => {
    setPeriod('daily');
    setGoalValue(dailyGoal.toString());
    setMessage(null);
  };

  return (
    <div className="goal-settings-container">
      <div className="goal-settings-header">
        <h3>💰 Set Carbon Budget</h3>
        <p>Define your environmental impact goals by setting daily, weekly, or monthly carbon budget limits.</p>
      </div>

      {/* Period Selection */}
      <div className="period-selection">
        <div className="period-option">
          <input
            type="radio"
            id="daily"
            name="period"
            value="daily"
            checked={period === 'daily'}
            onChange={() => handlePeriodChange('daily')}
          />
          <label htmlFor="daily">
            <span className="period-icon">📅</span>
            <span>Daily</span>
          </label>
        </div>

        <div className="period-option">
          <input
            type="radio"
            id="weekly"
            name="period"
            value="weekly"
            checked={period === 'weekly'}
            onChange={() => handlePeriodChange('weekly')}
          />
          <label htmlFor="weekly">
            <span className="period-icon">📊</span>
            <span>Weekly</span>
          </label>
        </div>

        <div className="period-option">
          <input
            type="radio"
            id="monthly"
            name="period"
            value="monthly"
            checked={period === 'monthly'}
            onChange={() => handlePeriodChange('monthly')}
          />
          <label htmlFor="monthly">
            <span className="period-icon">📈</span>
            <span>Monthly</span>
          </label>
        </div>
      </div>

      {/* Goal Input */}
      <div className="goal-inputs-grid">
        <div className="goal-input-group">
          <label>
            {period.charAt(0).toUpperCase() + period.slice(1)} Carbon Budget
          </label>
          <input
            type="number"
            value={goalValue}
            onChange={(e) => setGoalValue(e.target.value)}
            step="0.1"
            min="0.1"
            placeholder="Enter your target"
          />
          <div className="input-suffix">kg CO₂e per {period}</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="goal-actions">
        <button
          className="save-goal-btn"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? '⏳ Saving...' : '💾 Save Budget'}
        </button>
        <button
          className="reset-goal-btn"
          onClick={handleReset}
          disabled={loading}
        >
          🔄 Reset
        </button>
      </div>

      {/* Status Messages */}
      {message && (
        <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
          {message.text}
        </div>
      )}

      {/* Current Budget Display */}
      <div className="current-budget-display">
        <div className="budget-display-row">
          <div className="budget-stat">
            <div className="budget-stat-label">Daily Budget</div>
            <div className="budget-stat-value">
              {currentBudgets.daily.toFixed(2)}
              <span className="budget-unit"> kg</span>
            </div>
          </div>
          <div className="budget-stat">
            <div className="budget-stat-label">Weekly Budget</div>
            <div className="budget-stat-value">
              {currentBudgets.weekly.toFixed(2)}
              <span className="budget-unit"> kg</span>
            </div>
          </div>
          <div className="budget-stat">
            <div className="budget-stat-label">Monthly Budget</div>
            <div className="budget-stat-value">
              {currentBudgets.monthly.toFixed(2)}
              <span className="budget-unit"> kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoalSettings;
