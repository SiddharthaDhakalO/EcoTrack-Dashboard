import './StateCard.css';

interface StateCardProps {
  label: string;
  value: number | string;
  trend: string;
  subtext: string;
  icon: string;
}

const StateCard = ({ label, value, subtext, trend, icon }: StateCardProps) => {
  // Logic to determine trend color
  // If label contains "Impact" or "Emissions", Up is Bad.
  // If label contains "Activities" or "Saved", Up is Good.

  let colorClass = 'trend-neutral';
  if (label.includes('Saved') || label.includes('Activities')) {
    colorClass = trend.includes('↗') ? 'trend-positive' : 'trend-negative';
  } else {
    colorClass = trend.includes('↗') ? 'trend-negative' : 'trend-positive';
  }

  return (
    <div className="stat-card">
      <div className="stat-header">
        <div className="icon-circle">
          {icon}
        </div>
        <div>
          <p className="stat-label">{label}</p>
          <h2 className="stat-value">{value}</h2>
        </div>
      </div>
      <p className="stat-subtext">{subtext}</p>
      <p className={`stat-trend ${colorClass}`}>
        {trend}
      </p>
    </div>
  );
};

export default StateCard;
