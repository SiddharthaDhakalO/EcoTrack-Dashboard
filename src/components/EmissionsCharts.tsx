import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface Activity {
  type: string;
  carbonProduced: number;
}

interface Props {
  data: Activity[];
}

const COLORS = ['#00d1b2', '#3273dc', '#ffdd57', '#ff3860'];

const EmissionsChart = ({ data }: Props) => {
  // 1. Prepare data for the chart: Group by type
  const chartData = data.reduce((acc: any[], current) => {
    const existing = acc.find(item => item.name === current.type);
    if (existing) {
      existing.value += current.carbonProduced;
    } else {
      acc.push({ name: current.type, value: current.carbonProduced });
    }
    return acc;
  }, []);

  return (
    <div style={{ background: 'white', padding: '20px', borderRadius: '12px', height: '350px' }}>
      <h3>Emissions Breakdown (kg CO₂)</h3>
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EmissionsChart;