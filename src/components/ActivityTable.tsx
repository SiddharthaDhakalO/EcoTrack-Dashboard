import type { Activity } from '../types';
import './ActivityTable.css';
import { formatDuration } from '../assets/Utility/formatters';

interface Props {
  activities: Activity[];
  onDelete?: (id: number) => void;
}

const ActivityTable = ({ activities, onDelete }: Props) => {
  const formatDateTime = (timestamp?: string | number): string => {
    if (!timestamp) return 'Unknown';
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  };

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

  if (activities.length === 0) {
    return <div className="empty-state">No activities logged yet. Start tracking to see your history!</div>;
  }

  return (
    <table className="activity-table">
      <thead>
        <tr>
          <th>Activity Type</th>
          <th>Date & Time</th>
          <th>Duration</th>
          <th>Emissions (kg CO₂)</th>
          <th>Source</th>
          {onDelete && <th>Action</th>}
        </tr>
      </thead>
      <tbody>
        {activities.slice().reverse().map((activity) => (
          <tr key={activity.id}>
            <td>
              <div className="activity-type-cell">
                <span className="activity-icon">{getActivityIcon(activity.type)}</span>
                <span>{activity.type}</span>
              </div>
            </td>
            <td>
              <div className="datetime-cell">
                {formatDateTime(activity.timestamp)}
              </div>
            </td>
            <td>
              <div className="duration-cell">
                ⏱️ {formatDuration(activity.duration)}
              </div>
            </td>
            <td>
              <span className="emission-value">
                {activity.carbonProduced.toFixed(3)}
              </span>
            </td>
            <td>
              <span className={`source-badge ${activity.source || 'manual'}`}>
                {activity.source === 'extension' ? '🔌 Auto' : '✏️ Manual'}
              </span>
            </td>
            {onDelete && (
              <td>
                <button
                  className="delete-btn"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this activity?')) {
                      onDelete(activity.id);
                    }
                  }}
                  title="Delete this activity"
                >
                  🗑️ Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ActivityTable;
