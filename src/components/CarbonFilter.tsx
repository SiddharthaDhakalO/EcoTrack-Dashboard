import React, { useState, useMemo, useEffect } from 'react';
import './CarbonFilter.css';
import type { Activity } from '../types';
import { parseEcoTimestamp } from '../assets/Utility/formatters';

interface FilterState {
  periodType: 'custom' | 'preset';
  preset: 'last7' | 'last30' | 'last6months' | 'lastyear' | 'alltime';
  startDate: string;
  endDate: string;
  activityType: 'all' | string;
}

interface CarbonFilterProps {
  activities: Activity[];
  searchQuery?: string;
  onFilterChange?: (filtered: Activity[]) => void;
}

const CarbonFilter: React.FC<CarbonFilterProps> = ({ activities, searchQuery = '', onFilterChange }) => {
  const [filter, setFilter] = useState<FilterState>({
    periodType: 'preset',
    preset: 'last30',
    startDate: '',
    endDate: '',
    activityType: 'all',
  });

  const [showCustomRange, setShowCustomRange] = useState(false);

  // Get unique activity types
  const activityTypes = useMemo(() => {
    const types = new Set(activities.map(a => a.type));
    return Array.from(types).sort();
  }, [activities]);

  // Filter activities based on current filter state
  const filteredActivities = useMemo(() => {
    let result = [...activities];

    // Apply period filter
    const now = new Date();
    let startDate: Date;

    if (filter.periodType === 'preset') {
      switch (filter.preset) {
        case 'last7':
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case 'last30':
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          break;
        case 'last6months':
          startDate = new Date(now.getTime() - 180 * 24 * 60 * 60 * 1000);
          break;
        case 'lastyear':
          startDate = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
          break;
        case 'alltime':
          startDate = new Date(0);
          break;
        default:
          startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      }
    } else {
      startDate = filter.startDate ? new Date(filter.startDate) : new Date(0);
      const endDateObj = filter.endDate ? new Date(filter.endDate) : now;
      
      result = result.filter(a => {
        const actDate = parseEcoTimestamp(a.timestamp);
        if (!actDate) return false;
        return actDate >= startDate && actDate <= endDateObj;
      });

      return filter.activityType === 'all'
        ? result
        : result.filter(a => a.type === filter.activityType);
    }

    result = result.filter(a => {
      const actDate = parseEcoTimestamp(a.timestamp);
      if (!actDate) return false;
      return actDate >= startDate;
    });

    // Apply activity type filter
    if (filter.activityType !== 'all') {
      result = result.filter(a => a.type === filter.activityType);
    }

    const normalizedQuery = searchQuery.trim().toLowerCase();
    if (normalizedQuery) {
      result = result.filter((a) => {
        const searchable = [
          a.type,
          a.serviceName || '',
          a.source || '',
          String(a.duration),
          String(a.carbonProduced),
        ].join(' ').toLowerCase();
        return searchable.includes(normalizedQuery);
      });
    }

    return result;
  }, [activities, filter, searchQuery]);

  useEffect(() => {
    onFilterChange?.(filteredActivities);
  }, [filteredActivities, onFilterChange]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalCarbon = filteredActivities.reduce((sum, a) => sum + a.carbonProduced, 0);
    const avgCarbon = filteredActivities.length > 0 ? totalCarbon / filteredActivities.length : 0;
    
    const days = new Set(
      filteredActivities.map(a => {
        const date = parseEcoTimestamp(a.timestamp) || new Date();
        return date.toISOString().split('T')[0];
      })
    ).size;

    const dailyAvg = days > 0 ? totalCarbon / days : 0;
    
    return {
      totalCarbon: totalCarbon.toFixed(3),
      avgPerActivity: avgCarbon.toFixed(3),
      dailyAvg: dailyAvg.toFixed(3),
      activitiesCount: filteredActivities.length,
      daysTracked: days,
    };
  }, [filteredActivities]);

  const handlePresetClick = (preset: FilterState['preset']) => {
    setFilter(prev => ({
      ...prev,
      periodType: 'preset',
      preset,
    }));
    setShowCustomRange(false);
  };

  const handleCustomDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilter(prev => ({
      ...prev,
      periodType: 'custom',
      [name]: value,
    }));
  };

  const handleActivityTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilter(prev => ({
      ...prev,
      activityType: e.target.value,
    }));
  };

  const handleReset = () => {
    setFilter({
      periodType: 'preset',
      preset: 'last30',
      startDate: '',
      endDate: '',
      activityType: 'all',
    });
    setShowCustomRange(false);
    onFilterChange?.(activities);
  };

  const handleApply = () => {
    onFilterChange?.(filteredActivities);
  };

  return (
    <div className="carbon-filter-container">
      <div className="filter-header">
        <h3>Search Carbon Consumption</h3>
      </div>

      {/* Period Selection */}
      <div className="period-buttons">
        <button
          className={`period-btn ${filter.periodType === 'preset' && filter.preset === 'last7' ? 'active' : ''}`}
          onClick={() => handlePresetClick('last7')}
        >
          Last 7 Days
        </button>
        <button
          className={`period-btn ${filter.periodType === 'preset' && filter.preset === 'last30' ? 'active' : ''}`}
          onClick={() => handlePresetClick('last30')}
        >
          Last 30 Days
        </button>
        <button
          className={`period-btn ${filter.periodType === 'preset' && filter.preset === 'last6months' ? 'active' : ''}`}
          onClick={() => handlePresetClick('last6months')}
        >
          Last 6 Months
        </button>
        <button
          className={`period-btn ${filter.periodType === 'preset' && filter.preset === 'lastyear' ? 'active' : ''}`}
          onClick={() => handlePresetClick('lastyear')}
        >
          Last Year
        </button>
        <button
          className={`period-btn ${filter.periodType === 'preset' && filter.preset === 'alltime' ? 'active' : ''}`}
          onClick={() => handlePresetClick('alltime')}
        >
          All Time
        </button>
        <button
          className={`period-btn ${showCustomRange ? 'active' : ''}`}
          onClick={() => setShowCustomRange(!showCustomRange)}
        >
          Custom Range
        </button>
      </div>

      {/* Filter Controls */}
      <div className="filter-controls">
        {showCustomRange && (
          <div className="date-range-inputs">
            <div className="filter-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={filter.startDate}
                onChange={handleCustomDateChange}
              />
            </div>
            <div className="filter-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={filter.endDate}
                onChange={handleCustomDateChange}
              />
            </div>
          </div>
        )}

        <div className="filter-group">
          <label>Activity Type</label>
          <select value={filter.activityType} onChange={handleActivityTypeChange}>
            <option value="all">All Activities</option>
            {activityTypes.map(type => (
              <option key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="filter-actions">
        <button className="filter-apply" onClick={handleApply}>
          View Results ({filteredActivities.length})
        </button>
        <button className="filter-reset" onClick={handleReset}>
          Reset Filters
        </button>
      </div>

      {/* Results Summary */}
      {filteredActivities.length > 0 ? (
        <div className="filter-results">
          <div className="results-summary">
            <div className="result-card">
              <div className="result-label">Total Carbon</div>
              <div className="result-value">{stats.totalCarbon}</div>
              <div className="result-unit">kg CO₂e</div>
            </div>
            <div className="result-card">
              <div className="result-label">Daily Average</div>
              <div className="result-value">{stats.dailyAvg}</div>
              <div className="result-unit">kg CO₂e/day</div>
            </div>
            <div className="result-card">
              <div className="result-label">Activities</div>
              <div className="result-value">{stats.activitiesCount}</div>
              <div className="result-unit">logged</div>
            </div>
            <div className="result-card">
              <div className="result-label">Days Tracked</div>
              <div className="result-value">{stats.daysTracked}</div>
              <div className="result-unit">days</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="filter-empty-state">
          <p>📭 No activities found for the selected period</p>
          <p style={{ fontSize: '0.85rem' }}>Try adjusting your filters or date range</p>
        </div>
      )}
    </div>
  );
};

export default CarbonFilter;
