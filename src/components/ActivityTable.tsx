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
    return <p style={{ textAlign: 'center', color: '#888' }}>No activities logged yet. Start tracking to see your history!</p>;
  }

  return (
    <div style={{ marginTop: '30px', background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
      <h3 style={{ marginBottom: '15px' }}>Recent Activity History</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #f0f0f0', color: '#666', fontSize: '0.9rem' }}>
            <th style={{ padding: '10px' }}>Type</th>
            <th style={{ padding: '10px' }}>Duration</th>
            <th style={{ padding: '10px' }}>Emissions (kg CO₂)</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.id} style={{ borderBottom: '1px solid #f9f9f9' }}>
              <td style={{ padding: '12px' }}>
                <span style={{ marginRight: '8px' }}>
                  {activity.type === 'Streaming' ? '📺' : 
                   activity.type === 'Video Call' ? '📞' : 
                   activity.type === 'Email' ? '📧' : '🌐'}
                </span>
                {activity.type}
              </td>
              <td style={{ padding: '12px' }}>{activity.duration} mins</td>
              <td style={{ padding: '12px', fontWeight: 'bold', color: '#2ecc71' }}>
                {activity.carbonProduced.toFixed(3)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ActivityTable;