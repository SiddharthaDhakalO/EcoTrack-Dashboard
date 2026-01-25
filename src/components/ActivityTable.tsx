import './ActivityTable.css';

interface Activity {
  id: number;
  type: string;
  duration: number;
  carbonProduced: number;
}

interface Props {
  activities: Activity[];
}

const ActivityTable = ({ activities }: Props) => {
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
        </tr>
      </thead>
      <tbody>
        {activities.slice().reverse().map((activity) => (
          <tr key={activity.id}>
            <td>
              <span style={{ marginRight: '10px', fontSize: '1.2em' }}>
                {activity.type === 'Streaming' ? '📺' :
                  activity.type === 'Video Call' ? '📞' :
                    activity.type === 'Email' ? '📧' : '🌐'}
              </span>
              {activity.type}
            </td>
            <td>{activity.duration} mins</td>
            <td>
              <span className="emission-value">
                {activity.carbonProduced.toFixed(3)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ActivityTable;
