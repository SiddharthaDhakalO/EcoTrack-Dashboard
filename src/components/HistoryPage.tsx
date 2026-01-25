import ActivityTable from './ActivityTable';

interface Activity {
    id: number;
    type: string;
    duration: number;
    carbonProduced: number;
}

interface HistoryPageProps {
    activities: Activity[];
    onClearHistory: () => void;
}

const HistoryPage = ({ activities, onClearHistory }: HistoryPageProps) => {
    const totalEmissions = activities.reduce((acc, curr) => acc + curr.carbonProduced, 0);

    return (
        <div className="main-content">
            <div className="section-header">
                <h2 className="section-title">Activity History</h2>

                {activities.length > 0 && (
                    <button
                        onClick={onClearHistory}
                        className="btn btn-danger"
                    >
                        🗑️ Clear History
                    </button>
                )}
            </div>

            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>📊</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Entries</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{activities.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>🌫️</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Emissions</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{totalEmissions.toFixed(2)} kg</h2>
                    </div>
                </div>
            </div>

            <div className="card">
                <ActivityTable activities={activities} />
            </div>
        </div>
    );
};

export default HistoryPage;
