import './ImpactHero.css';
import { formatCarbon } from '../assets/Utility/formatters';

interface ImpactHeroProps {
  total: number;
  period: string;
}

const ImpactHero = ({ total, period }: ImpactHeroProps) => {
  // 1 kg CO2 approx equivalent to 5km driving (average car)
  const drivingKm = (total * 5).toFixed(1);

  // 1 kg CO2 approx equivalent to charging ~120 smartphones
  const smartphones = Math.round(total * 120);

  return (
    <div className="hero-container">
      <p className="hero-supertext">
        Your Carbon Footprint
      </p>
      <h1 className="hero-title">
        {formatCarbon(total)} <span style={{ fontSize: '0.5em', textTransform: 'none' }}>CO₂</span>
      </h1>
      <p className="hero-subtitle">{period}</p>

      <div className="impact-equivalents">
        <div className="equivalent-chip">
          <span>🚗</span>
          <span>Driving <strong>{drivingKm} km</strong></span>
        </div>
        <div className="equivalent-chip">
          <span>📱</span>
          <span>Charging <strong>{smartphones} phones</strong></span>
        </div>
      </div>
    </div>
  );
};

export default ImpactHero;
