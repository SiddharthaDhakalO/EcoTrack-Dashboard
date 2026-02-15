import type { Activity } from '../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { BarChart, Bar, XAxis, YAxis } from 'recharts';

interface Props {
  data: Activity[];
}

const COLORS = ['#00d1b2', '#3273dc', '#ffdd57', '#ff3860'];

const EmissionsChart = ({ data }: Props) => {
  // 1. Prepare data for the pie chart: Group by type
  const chartData = data.reduce((acc: any[], current) => {
    const existing = acc.find(item => item.name === current.type);
    if (existing) {
      existing.value += current.carbonProduced;
    } else {
      acc.push({ name: current.type, value: current.carbonProduced });
    }
    return acc;
  }, []);

  // 2. Prepare data for the bar chart: Group by date
  const summaryData = Object.values(
    data.reduce((acc: Record<string, { label: string; totalCarbon: number }>, current) => {
      const date = current.timestamp
        ? new Date(current.timestamp).toISOString().split('T')[0]
        : new Date().toISOString().split('T')[0];
      if (acc[date]) {
        acc[date].totalCarbon += current.carbonProduced;
      } else {
        acc[date] = { label: date, totalCarbon: current.carbonProduced };
      }
      return acc;
    }, {})
  ).sort((a, b) => a.label.localeCompare(b.label));

  return (
    <div className="card" style={{ padding: '1.5rem', height: '100%', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
      <div>
      <h3 style={{ margin: '0 0 1.5rem', fontSize: '1.1rem', color: 'var(--text-main)' }}>Emissions Breakdown</h3>
      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            <Legend verticalAlign="bottom" height={36} iconType="circle" />
          </PieChart>
        </ResponsiveContainer>
      </div>
      </div>
      <div>

      <h3 style={{ margin: '1.5rem 0 1rem', fontSize: '1.1rem', color: 'var(--text-main)' }}>Daily Emissions</h3>
      <div style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={summaryData}>
            <XAxis dataKey="label" tickFormatter={(str) => new Date(str).toLocaleDateString()} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalCarbon" fill="#10b981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      </div>
    </div>
   );
};

export default EmissionsChart;