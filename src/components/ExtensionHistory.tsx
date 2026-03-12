import { useState, useEffect } from 'react';
import type { Activity } from '../types';
import { calculateCarbon } from '../assets/Utility/carbonFngine';
import './ActivityTable.css';
import { formatCarbon, parseEcoTimestamp } from '../assets/Utility/formatters';

declare const chrome: any;

const ExtensionHistory = () => {
    const [extensionActivities, setExtensionActivities] = useState<Activity[]>([]);
    const [extensionStatus, setExtensionStatus] = useState<'checking' | 'available' | 'unavailable'>('checking');
    const [rawData, setRawData] = useState<any[]>([]);

    useEffect(() => {
        // Check if Chrome extension API is available
        if (typeof chrome !== 'undefined' && chrome.storage) {
            setExtensionStatus('available');

            // Load extension data
            loadExtensionData();

            // Set up polling to check for new data every 3 seconds
            const interval = setInterval(loadExtensionData, 3000);

            return () => clearInterval(interval);
        } else {
            setExtensionStatus('unavailable');
        }
    }, []);

    const loadExtensionData = () => {
        if (typeof chrome !== 'undefined' && chrome.storage) {
            chrome.storage.local.get(['ext-activities'], (result: any) => {
                const extData = result['ext-activities'] || [];
                setRawData(extData);

                if (extData.length > 0) {
                    const convertedData: Activity[] = extData.map((ex: any) => ({
                        id: ex.id || Date.now() + Math.random(),
                        type: ex.type,
                        duration: 1,
                        carbonProduced: calculateCarbon(ex.type, 1),
                        timestamp: ex.timestamp,
                        source: 'extension' as const,
                        serviceName: ex.serviceName
                    }));
                    setExtensionActivities(convertedData);
                }
            });
        }
    };

    const clearExtensionData = () => {
        if (typeof chrome !== 'undefined' && chrome.storage) {
            chrome.storage.local.set({ 'ext-activities': [] }, () => {
                setExtensionActivities([]);
                setRawData([]);
                alert('Extension data cleared!');
            });
        }
    };

    const syncToDashboard = () => {
        if (extensionActivities.length > 0) {
            // Get existing activities from localStorage
            const existing = localStorage.getItem('eco-activities');
            const existingActivities = existing ? JSON.parse(existing) : [];

            // Add extension activities
            const combined = [...existingActivities, ...extensionActivities];
            localStorage.setItem('eco-activities', JSON.stringify(combined));

            // Clear extension storage
            clearExtensionData();

            alert('Extension activities synced to dashboard! Refresh the page to see them.');
        }
    };

    if (extensionStatus === 'checking') {
        return (
            <div className="main-content">
                <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2>🔄 Checking Extension Status...</h2>
                </div>
            </div>
        );
    }

    if (extensionStatus === 'unavailable') {
        return (
            <div className="main-content">
                <div className="card" style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#fff3cd', border: '1px solid #ffc107' }}>
                    <h2>⚠️ Extension Not Detected</h2>
                    <p style={{ marginTop: '1rem', color: '#856404' }}>
                        The Chrome extension is not installed or not accessible.
                    </p>
                    <div style={{ marginTop: '1.5rem', textAlign: 'left', backgroundColor: 'white', padding: '1rem', borderRadius: '8px' }}>
                        <h3>📋 Installation Steps:</h3>
                        <ol style={{ paddingLeft: '1.5rem' }}>
                            <li>Open Chrome and navigate to <code>chrome://extensions/</code></li>
                            <li>Enable "Developer mode" (toggle in top right)</li>
                            <li>Click "Load unpacked"</li>
                            <li>Select the <code>extension/</code> folder from this project</li>
                            <li>Refresh this page</li>
                        </ol>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="main-content">
            <div className="section-header">
                <h2 className="section-title">🔌 Extension Activity Monitor</h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {extensionActivities.length > 0 && (
                        <>
                            <button onClick={syncToDashboard} className="btn btn-primary">
                                ⬇️ Sync to Dashboard
                            </button>
                            <button onClick={clearExtensionData} className="btn btn-danger">
                                🗑️ Clear Extension Data
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem', backgroundColor: '#e3f2fd' }}>
                <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>✅</span>
                    Extension Connected
                </h3>
                <p style={{ margin: '0.5rem 0 0 0', color: '#1565c0' }}>
                    The extension is actively monitoring your browser activity.
                    Visit YouTube, Netflix, Spotify, Gmail, WhatsApp, or Google Search to see activities tracked here.
                </p>
            </div>

            <div className="stats-grid" style={{ marginBottom: '2rem' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>🔌</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tracked Activities</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>{extensionActivities.length}</h2>
                    </div>
                </div>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2rem' }}>🌫️</div>
                    <div>
                        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Emissions</p>
                        <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--text-main)' }}>
                            {formatCarbon(extensionActivities.reduce((sum, a) => sum + a.carbonProduced, 0))}
                        </h2>
                    </div>
                </div>
            </div>

            {extensionActivities.length === 0 ? (
                <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
                    <h3>No Activities Tracked Yet</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
                        Visit one of the tracked websites to see activities appear here automatically.
                    </p>
                    <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        <span>📺 YouTube</span>
                        <span>🎬 Netflix</span>
                        <span>🎵 Spotify</span>
                        <span>📧 Gmail</span>
                        <span>💬 WhatsApp</span>
                        <span>🔍 Google</span>
                    </div>
                </div>
            ) : (
                <div className="card">
                    <table className="activity-table">
                        <thead>
                            <tr>
                                <th>Service</th>
                                <th>Type</th>
                                <th>Timestamp</th>
                                <th>Emissions (kg CO₂)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {extensionActivities.slice().reverse().map((activity: any) => (
                                <tr key={activity.id}>
                                    <td>
                                        <span style={{ marginRight: '10px', fontSize: '1.2em' }}>
                                            {activity.type === 'Streaming' ? '📺' :
                                             activity.type === 'Music' ? '🎵' :
                                             activity.type === 'Email' ? '📧' :
                                             activity.type === 'Communication' ? '💬' :
                                             activity.type === 'Browsing' ? '🌐' : '📱'}
                                        </span>
                                        {activity.serviceName || 'Unknown'}
                                    </td>
                                    <td>{activity.type}</td>
                                    <td style={{ fontSize: '0.9em', color: 'var(--text-secondary)' }}>
                                        {activity.timestamp ? (parseEcoTimestamp(activity.timestamp)?.toLocaleString() || 'N/A') : 'N/A'}
                                    </td>
                                    <td>
                                        <span className="emission-value">
                                            {formatCarbon(activity.carbonProduced)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Debug section */}
            <details style={{ marginTop: '2rem' }}>
                <summary style={{ cursor: 'pointer', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
                    🔧 Debug Info (Click to expand)
                </summary>
                <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#f5f5f5', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85em' }}>
                    <p><strong>Chrome API Available:</strong> {typeof chrome !== 'undefined' ? 'Yes' : 'No'}</p>
                    <p><strong>Chrome Storage Available:</strong> {typeof chrome !== 'undefined' && chrome.storage ? 'Yes' : 'No'}</p>
                    <p><strong>Raw Data Count:</strong> {rawData.length}</p>
                    <p><strong>Raw Data:</strong></p>
                    <pre style={{ backgroundColor: 'white', padding: '1rem', borderRadius: '4px', overflow: 'auto' }}>
                        {JSON.stringify(rawData, null, 2)}
                    </pre>
                </div>
            </details>
        </div>
    );
};

export default ExtensionHistory;
