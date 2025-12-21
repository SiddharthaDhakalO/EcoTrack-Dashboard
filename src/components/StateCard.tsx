

interface StateCardProps {
    label: string;
    value: number | string;
    unit?: string;
}

const StateCard = ({label, value, unit}: StateCardProps) => {
    return (
<div className="state-card">
        <h3>{label}</h3>
        <p>{value}
            {unit}
        </p>
</div>
    );
};

export default StateCard