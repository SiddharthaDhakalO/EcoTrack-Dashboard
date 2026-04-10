import React, { useState, useEffect } from 'react';
import type { Activity } from '../types';
import ActivityTable from './ActivityTable';
import CarbonFilter from './CarbonFilter';
import { formatCarbon } from '../assets/Utility/formatters';

interface HistoryPageProps {
    activities: Activity[];
    onClearHistory: () => void;
    onDeleteActivity: (id: number) => void;
}

const HistoryPage = ({ activities, onClearHistory, onDeleteActivity }: HistoryPageProps) => {
    const [filteredActivities, setFilteredActivities] = useState<Activity[]>(activities);

    useEffect(() => {
        setFilteredActivities(activities);
    }, [activities]);

    const totalEmissions = filteredActivities.reduce((acc, curr) => acc + curr.carbonProduced, 0);
    const autoTracked = filteredActivities.filter(a => a.source === 'extension').length;
    const manualLogged = filteredActivities.filter(a => a.source === 'manual').length;

    return (
        <div className="main-content">
            <div className="section-header">
                <h2 className="section-title">Activity History</h2>

                {activities.length > 0 && (
                    <button
                        onClick={onClearHistory}
                        className="btn btn-danger"
                    >
                        Clear History
                    </button>
                )}
            </div>

            <CarbonFilter activities={activities} onFilterChange={setFilteredActivities} />

            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>📊</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Entries</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{filteredActivities.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>🌫️</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Emissions</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{formatCarbon(totalEmissions)}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>🔌</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Auto-Tracked</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{autoTracked}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '1.2rem' }}>✏️</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Manual Logged</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{manualLogged}</h2>
                    </div>
                </div>
            </div>

            <div className="card">
                <div className="activity-table-wrapper">
                    <ActivityTable activities={filteredActivities} onDelete={onDeleteActivity} />
                </div>
            </div>
        </div>
    );
};

export default HistoryPage;
