import React, { useMemo } from 'react';
import './RecentUsage.css';
import type { Activity } from '../types';
import { formatCarbon, parseEcoTimestamp } from '../assets/Utility/formatters';

interface RecentUsageProps {
  activities: Activity[];
  onDelete?: (id: number) => void;
}

const RecentUsage: React.FC<RecentUsageProps> = ({ activities, onDelete }) => {
  // Get recent 5 activities sorted by newest first
  const recentActivities = useMemo(() => {
    return [...activities]
      .sort((a, b) => {
        const dateA = new Date(a.timestamp || 0).getTime();
        const dateB = new Date(b.timestamp || 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);
  }, [activities]);

  const getActivityIcon = (type: string): string => {
    const icons: Record<string, string> = {
      'Streaming': '📺',
      'Music': '🎵',
      'Email': '📧',
      'Communication': '💬',
      'Browsing': '🌐',
      'Gaming': '🎮',
      'Shopping': '🛒',
      'Social Media': '📱',
      'Video Call': '📹',
      'Cloud Storage': '☁️',
    };
    return icons[type] || '📊';
  };

  const formatTime = (timestamp?: string | number): string => {
    const date = parseEcoTimestamp(timestamp);
    if (!date) return 'Unknown';
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

  const formatDate = (timestamp?: string | number): string => {
    const date = parseEcoTimestamp(timestamp);
    if (!date) return 'Unknown';
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const formatDuration = (minutes: number): string => {
    if (minutes < 60) return `${Math.round(minutes)}m`;
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  if (activities.length === 0) {
    return (
      <div className="recent-usage-container">
        <div className="empty-usage-state">
          <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📭</p>
          <p>No usage data yet. Start tracking your carbon footprint!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="recent-usage-container">
      <table className="usage-table">
        <thead>
          <tr>
            <th>Activity</th>
            <th>Date & Time</th>
            <th>Duration</th>
            <th>Carbon Emissions</th>
            <th>Source</th>
            {onDelete && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {recentActivities.map((activity) => (
            <tr key={activity.id}>
              <td>
                <div className="activity-type-cell">
                  <span className="activity-icon">{getActivityIcon(activity.type)}</span>
                  <div className="activity-name">
                    <span>{activity.type}</span>
                    {activity.serviceName && (
                      <span className="service-name">{activity.serviceName}</span>
                    )}
                  </div>
                </div>
              </td>
              <td>
                <div className="timestamp-cell">
                  {formatDate(activity.timestamp)} • {formatTime(activity.timestamp)}
                </div>
              </td>
              <td>
                <div className="duration-cell">
                  ⏱️ {formatDuration(activity.duration)}
                </div>
              </td>
              <td>
                <div className="carbon-cell">
                  <span className="carbon-value">{formatCarbon(activity.carbonProduced)}</span>
                  <span className="carbon-unit">CO₂e</span>
                </div>
              </td>
              <td>
                <span className={`source-badge ${activity.source || 'manual'}`}>
                  {activity.source === 'extension' ? '🔌 Auto' : '✏️ Manual'}
                </span>
              </td>
              {onDelete && (
                <td>
                  <div className="action-cell">
                    <button
                      className="delete-usage-btn"
                      onClick={() => {
                        if (window.confirm('Remove this usage record?')) {
                          onDelete(activity.id);
                        }
                      }}
                      title="Delete this activity"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default RecentUsage;
