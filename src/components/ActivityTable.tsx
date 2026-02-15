import type { Activity } from '../types';
import './ActivityTable.css';
import { formatDuration } from '../assets/Utility/formatters';
interface Props {
  activities: Activity[];
  onDelete?: (id: number) => void;
}

const ActivityTable = ({ activities, onDelete }: Props) => {
  if (activities.length === 0) {
    return <div className="empty-state">No activities logged yet. Start tracking to see your history!</div>;
  }

  return (
    <table className="activity-table">
      <thead>
        <tr>
          <th>Type</th>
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
              <span style={{ marginRight: '10px', fontSize: '1.2em' }}>
                {activity.type === 'Streaming' ? '📺' :
                  activity.type === 'Music' ? '🎵' :
                  activity.type === 'Email' ? '📧' :
                  activity.type === 'Communication' ? '💬' :
                  activity.type === 'Browsing' ? '🌐' : '📱'}
              </span>
              {activity.type}
            </td>
            <td>{formatDuration(activity.duration)}</td>
            <td>
              <span className="emission-value">
                {activity.carbonProduced.toFixed(3)}
              </span>
            </td>
            <td>
              <span style={{
                padding: '4px 8px',
                borderRadius: '4px',
                fontSize: '0.85em',
                backgroundColor: activity.source === 'extension' ? '#e3f2fd' : '#f5f5f5',
                color: activity.source === 'extension' ? '#1976d2' : '#666'
              }}>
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
                >
                  Delete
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
