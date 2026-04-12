import { useState, useMemo } from 'react';
import type { Activity } from '../types';
import './ActivityTable.css';
import { formatDuration, formatCarbon, formatDateTime, parseEcoTimestamp } from '../assets/Utility/formatters';

interface Props {
  activities: Activity[];
  onDelete?: (id: number) => void;
}

const ActivityTable = ({ activities, onDelete }: Props) => {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  const activityTypes = useMemo(() => {
    return Array.from(new Set(activities.map(a => a.type))).sort();
  }, [activities]);

  const filteredActivities = useMemo(() => {
    return activities.filter(a => {
      const typeMatch = typeFilter === 'all' || a.type === typeFilter;
      
      const actDate = parseEcoTimestamp(a.timestamp);
      let dateMatch = true;
      if (actDate) {
        if (startDate) {
          const start = new Date(startDate);
          dateMatch = dateMatch && actDate >= start;
        }
        if (endDate) {
          const end = new Date(endDate);
          end.setHours(23, 59, 59, 999);
          dateMatch = dateMatch && actDate <= end;
        }
      }

      return typeMatch && dateMatch;
    }).sort((a,b) => {
        const da = parseEcoTimestamp(a.timestamp)?.getTime() || 0;
        const db = parseEcoTimestamp(b.timestamp)?.getTime() || 0;
        return db - da; // Newest first
    });
  }, [activities, typeFilter, startDate, endDate]);

  // Pagination logic
  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage);
  const currentData = filteredActivities.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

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

  return (
    <div className="activity-tab-content">
      <div className="tab-header-box">
        <h2 className="tab-title">Activity History Log</h2>
        <p className="tab-subtitle">Manage and monitor your digital carbon footprint entries</p>
      </div>

      <div className="table-filters card">
        <div className="filter-group">
          <label>Activity Type</label>
          <select value={typeFilter} onChange={(e) => { setTypeFilter(e.target.value); setCurrentPage(1); }}>
            <option value="all">All Types</option>
            {activityTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="filter-group">
          <label>From Date</label>
          <input type="date" value={startDate} onChange={(e) => { setStartDate(e.target.value); setCurrentPage(1); }} />
        </div>
        <div className="filter-group">
          <label>To Date</label>
          <input type="date" value={endDate} onChange={(e) => { setEndDate(e.target.value); setCurrentPage(1); }} />
        </div>
        <button 
          className="reset-filter-link"
          onClick={() => {
            setTypeFilter('all');
            setStartDate('');
            setEndDate('');
            setCurrentPage(1);
          }}
        >
          Reset
        </button>
      </div>

      <div className="table-scroll-container card">
        {filteredActivities.length === 0 ? (
          <div className="empty-state">No activities found matching these filters.</div>
        ) : (
          <>
            <div className="table-inner-scroll">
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
                  {currentData.map((activity) => (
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
                          {formatCarbon(activity.carbonProduced)}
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
                            🗑️ delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="pagination-bar">
                <button 
                  disabled={currentPage === 1}
                  onClick={() => {
                    setCurrentPage(prev => prev - 1);
                  }}
                  className="page-nav-btn"
                >
                  Prev
                </button>
                
                <div className="page-numbers">
                  {(() => {
                    const pages = [];
                    const wing = 1; // Show 1 page around current
                    
                    for (let i = 1; i <= totalPages; i++) {
                      if (
                        i === 1 || 
                        i === totalPages || 
                        (i >= currentPage - wing && i <= currentPage + wing)
                      ) {
                        pages.push(
                          <button
                            key={i}
                            className={`page-num-btn ${currentPage === i ? 'active' : ''}`}
                            onClick={() => {
                              setCurrentPage(i);
                            }}
                          >
                            {i}
                          </button>
                        );
                      } else if (
                        i === currentPage - wing - 1 || 
                        i === currentPage + wing + 1
                      ) {
                        pages.push(<span key={i} className="page-ellipsis">...</span>);
                      }
                    }
                    return pages;
                  })()}
                </div>

                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setCurrentPage(prev => prev + 1);
                  }}
                  className="page-nav-btn"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ActivityTable;
