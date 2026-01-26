import type { Activity } from '../types';

interface ServiceBreakdownProps {
    activities: Activity[];
}

const ServiceBreakdown = ({ activities }: ServiceBreakdownProps) => {
    // Group by activity type
    const summary = activities.reduce((acc: Record<string, number>, curr) => {
        const name = curr.type;
        acc[name] = (acc[name] || 0) + curr.carbonProduced;
        return acc;
    }, {} as Record<string, number>);

    return (
        <div className="service-card">
            <h3>Top Impact Sources</h3>
            {Object.entries(summary).map(([name, value]) => (
                <div key={name} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                    <span>{name}</span>
                    <span style={{ fontWeight: 'bold' }}>{value.toFixed(4)} kg</span>
                </div>
            ))}
        </div>
    );
};

export default ServiceBreakdown;
