import './StateCard.css';
import './StateCard.css'
interface StateCardProps {
    label: string;
    value: number | string;
    trend: string;
    subtext: string;
    icon: string;
}

const StateCard = ({label, value, subtext, trend, icon}: StateCardProps) => {
    return (
<div className="stat-card" style={{ flex: '1', minWidth: '200px' }}>
      <div className="icon-circle" style={{ background: '#f0f0f0', width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '10px' }}>
        {icon}
      </div>
      <h2 style={{ fontSize: '1.5rem', margin: '5px 0' }}>{value}</h2>
      <p style={{ fontSize: '0.9rem', color: '#666', fontWeight: 'bold' }}>{label}</p>
      <p style={{ fontSize: '0.8rem', color: '#999' }}>{subtext}</p>
      <p style={{ fontSize: '0.8rem', color: '#2ecc71', marginTop: '10px' }}>{trend}</p>
    </div>
    );
};

export default StateCard;