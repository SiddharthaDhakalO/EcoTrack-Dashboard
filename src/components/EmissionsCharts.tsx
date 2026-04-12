import { useState, useMemo } from 'react';
import type { Activity } from '../types';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { formatCarbon, parseEcoTimestamp } from '../assets/Utility/formatters';

interface Props {
  data: Activity[];
}

type CategoryKey = 'Streaming' | 'Browsing' | 'Social Media' | 'Background Services' | 'Miscellaneous';

const CATEGORY_COLORS: Record<CategoryKey, string> = {
  Streaming: '#6366f1',
  Browsing: '#22c55e',
  'Social Media': '#f97316',
  'Background Services': '#0ea5e9',
  Miscellaneous: '#a855f7'
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const mapToCategory = (type: string): CategoryKey => {
  const t = type.toLowerCase();
  if (t.includes('stream')) return 'Streaming';
  if (t.includes('browse')) return 'Browsing';
  if (t.includes('social')) return 'Social Media';
  if (t.includes('background') || t.includes('service')) return 'Background Services';
  return 'Miscellaneous';
};

interface MonthlyActivityTotals {
  month: string;
  Streaming: number;
  Browsing: number;
  'Social Media': number;
  'Background Services': number;
  Miscellaneous: number;
  _idx: number;
}

const EmissionsChart = ({ data }: Props) => {
  const [selectedYear, setSelectedYear] = useState<number>(() => {
    if (data.length > 0) {
      const lastDate = parseEcoTimestamp(data[data.length - 1].timestamp);
      return lastDate ? lastDate.getFullYear() : new Date().getFullYear();
    }
    return new Date().getFullYear();
  });

  const availableYears = useMemo(() => {
    const years = new Set(data.map(a => {
      const d = parseEcoTimestamp(a.timestamp);
      return d ? d.getFullYear() : null;
    }).filter(y => y !== null) as number[]);
    
    if (years.size === 0) years.add(new Date().getFullYear());
    return Array.from(years).sort((a, b) => b - a);
  }, [data]);

  const totals: Record<CategoryKey, number> = {
    Streaming: 0,
    Browsing: 0,
    'Social Media': 0,
    'Background Services': 0,
    Miscellaneous: 0
  };

  const monthlyData: MonthlyActivityTotals[] = MONTHS.map((month, index) => ({
    month,
    Streaming: 0,
    Browsing: 0,
    'Social Media': 0,
    'Background Services': 0,
    Miscellaneous: 0,
    _idx: index
  }));

  data.forEach((activity) => {
    const date = parseEcoTimestamp(activity.timestamp);
    if (!date) return;
    if (date.getFullYear() !== selectedYear) return;
    const monthIndex = date.getMonth();
    const category = mapToCategory(activity.type);
    monthlyData[monthIndex][category] += activity.carbonProduced;
    totals[category] += activity.carbonProduced;
  });

  const totalYear = Object.values(totals).reduce((sum, value) => sum + value, 0);

  return (
    <div className="card" style={{ padding: '1.2rem', minHeight: '470px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.8rem', alignItems: 'flex-start' }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Monthly Emissions</p>
          <h3 style={{ margin: '0.2rem 0 0', fontSize: '1.7rem' }}>
            {formatCarbon(totalYear)} <span style={{ color: 'var(--text-secondary)', fontWeight: 500, fontSize: '0.88em' }}>CO2e</span>
          </h3>
        </div>
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          alignItems: 'center'
        }}>
          <select 
            value={selectedYear} 
            onChange={(e) => setSelectedYear(Number(e.target.value))}
            style={{
              border: '1px solid var(--border-color)',
              borderRadius: '10px',
              padding: '0.4rem 0.6rem',
              fontSize: '0.78rem',
              background: 'var(--surface-1)',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              outline: 'none'
            }}
          >
            {availableYears.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          <div style={{
            border: '1px solid var(--border-color)',
            borderRadius: '10px',
            padding: '0.5rem 0.8rem',
            fontSize: '0.78rem',
            background: 'var(--surface-1)',
            color: 'var(--text-secondary)',
            fontWeight: 600
          }}>
            Jan {selectedYear} - Dec {selectedYear}
          </div>
        </div>
      </div>

      <div style={{ height: 340, marginTop: '0.8rem' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData} barCategoryGap={18} barSize={16}>
            <CartesianGrid vertical={false} stroke="rgba(120, 130, 120, 0.15)" />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
            <Tooltip
              cursor={{ fill: 'rgba(189, 211, 142, 0.15)' }}
              contentStyle={{ borderRadius: 12, border: '1px solid #dfe5d0', background: '#fff' }}
            />
            <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
            <Bar dataKey="Streaming" stackId="emissions" fill={CATEGORY_COLORS.Streaming} radius={[5, 5, 0, 0]} />
            <Bar dataKey="Browsing" stackId="emissions" fill={CATEGORY_COLORS.Browsing} />
            <Bar dataKey="Social Media" stackId="emissions" fill={CATEGORY_COLORS['Social Media']} />
            <Bar dataKey="Background Services" stackId="emissions" fill={CATEGORY_COLORS['Background Services']} />
            <Bar dataKey="Miscellaneous" stackId="emissions" fill={CATEGORY_COLORS.Miscellaneous} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EmissionsChart;
