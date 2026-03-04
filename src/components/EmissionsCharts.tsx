import type { Activity } from '../types';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { formatCarbon, parseEcoTimestamp } from '../assets/Utility/formatters';

interface Props {
  data: Activity[];
}

type CategoryKey = 'Technology' | 'Industries' | 'Vehicles' | 'Miscellaneous' | 'Buildings';

const CATEGORY_COLORS: Record<CategoryKey, string> = {
  Technology: '#b8df4f',
  Industries: '#8fbc2d',
  Vehicles: '#5e9e4d',
  Miscellaneous: '#2b8a57',
  Buildings: '#136444'
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const mapToCategory = (type: string): CategoryKey => {
  const t = type.toLowerCase();
  if (t.includes('shopping')) return 'Industries';
  if (t.includes('video call') || t.includes('communication')) return 'Miscellaneous';
  if (t.includes('gaming')) return 'Vehicles';
  if (t.includes('cloud')) return 'Buildings';
  return 'Technology';
};

const EmissionsChart = ({ data }: Props) => {
  const totals = {
    Technology: 0,
    Industries: 0,
    Vehicles: 0,
    Miscellaneous: 0,
    Buildings: 0
  };

  const year = data.length > 0
    ? (parseEcoTimestamp(data[data.length - 1].timestamp) || new Date()).getFullYear()
    : new Date().getFullYear();

  const monthlyData = MONTHS.map((month, index) => ({
    month,
    Technology: 0,
    Industries: 0,
    Vehicles: 0,
    Miscellaneous: 0,
    Buildings: 0,
    _idx: index
  }));

  data.forEach((activity) => {
    const date = parseEcoTimestamp(activity.timestamp);
    if (!date) return;
    if (date.getFullYear() !== year) return;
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
          border: '1px solid var(--border-color)',
          borderRadius: '10px',
          padding: '0.5rem 0.8rem',
          fontSize: '0.78rem',
          background: 'var(--surface-1)',
          color: 'var(--text-secondary)',
          fontWeight: 600
        }}>
          January {year} - December {year}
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
            <Bar dataKey="Technology" stackId="emissions" fill={CATEGORY_COLORS.Technology} radius={[5, 5, 0, 0]} />
            <Bar dataKey="Industries" stackId="emissions" fill={CATEGORY_COLORS.Industries} />
            <Bar dataKey="Vehicles" stackId="emissions" fill={CATEGORY_COLORS.Vehicles} />
            <Bar dataKey="Miscellaneous" stackId="emissions" fill={CATEGORY_COLORS.Miscellaneous} />
            <Bar dataKey="Buildings" stackId="emissions" fill={CATEGORY_COLORS.Buildings} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default EmissionsChart;
