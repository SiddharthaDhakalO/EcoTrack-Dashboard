interface ImpactHeroProps{
    total: number;
    period: string;
}

const ImpactHero =({ total, period}: ImpactHeroProps) => {
    return(
<div className="hero-container" style={{ textAlign: 'center', padding: '40px 0' }}>
      <p style={{ textTransform: 'uppercase', fontSize: '0.8rem', color: '#888' }}>
        Your Carbon Footprint
      </p>
      <h1 style={{ fontSize: '4rem', color: '#00d1b2', margin: '10px 0' }}>
        {total.toFixed(2)} kg CO₂
      </h1>
      <p style={{ color: '#555' }}>{period}</p>

    <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
        <span>🚗 Driving <strong>12.3 km</strong></span>
        <span>📱 Charging <strong>300 smartphones</strong></span>
      </div>
</div>
    );
};

export default ImpactHero;