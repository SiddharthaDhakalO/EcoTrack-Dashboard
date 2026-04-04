import { useState, useEffect } from 'react';
import { ComposedChart, Line, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import { apiClient } from '../services/api';

interface DailyCarbonData {
    date: string;
    actual: number | null;
}

// 1. Updated Interface to match your new Backend structure
interface ForecastResponse {
    userId: string;
    generatedAt: string;
    forecast: {
        forecastedCarbon: number[];
        confidenceLowerBound: number[];
        confidenceUpperBound: number[];
    };
    // Assuming your API now returns the recommendation object
    recommendation?: {
        title: string;
        message: string;
        severity: 'success' | 'warning' | 'critical';
    };
}

interface PredictionsTabProps {
    userId: string;
    historicalData: DailyCarbonData[];
}

interface ChartDataPoint {
    date: string;
    actual: number | null;
    predicted: number | null;
    lowerBoundary: number | null;
    upperBoundary: number | null;
}

const PredictionsTab = ({ userId, historicalData }: PredictionsTabProps) => {
    const [forecastData, setForecastData] = useState<ChartDataPoint[]>([]);
    const [recommendation, setRecommendation] = useState<ForecastResponse['recommendation'] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchForecast = async () => {
            if (!userId || historicalData.length === 0) return;
            setIsLoading(true);
            setError(null);

            try {
                const response = await apiClient.get<ForecastResponse>(`/predictions/forecast/${userId}`);
                const { forecast, recommendation } = response.data;
                const lastDate = new Date(historicalData[historicalData.length - 1].date);

                const predictions: ChartDataPoint[] = forecast.forecastedCarbon.map((val, i) => {
                    const nextDate = new Date(lastDate);
                    nextDate.setDate(lastDate.getDate() + (i + 1));

                    return {
                        date: nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                        predicted: Math.round(val * 100) / 100,
                        lowerBoundary: Math.round(forecast.confidenceLowerBound[i] * 100) / 100,
                        upperBoundary: Math.round(forecast.confidenceUpperBound[i] * 100) / 100,
                        actual: null
                    };
                });

                setForecastData(predictions);
                if (recommendation) setRecommendation(recommendation);

            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to generate forecast');
            } finally {
                setIsLoading(false);
            }
        };

        fetchForecast();
    }, [userId, historicalData]);

   const combinedData: ChartDataPoint[] = [
    // 1. Process Historical Data
    ...historicalData.map((d) => ({
        date: d.date,
        timestamp: new Date(d.date).getTime(), // Used for sorting
        displayDate: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        actual: d.actual,
        predicted: null,
        lowerBoundary: null,
        upperBoundary: null
    })),
    // 2. Process Forecast Data
    ...(forecastData.length > 0 ? [{
        ...forecastData[0],
        timestamp: new Date(historicalData[historicalData.length - 1].date).getTime(),
        displayDate: new Date(historicalData[historicalData.length - 1].date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        actual: historicalData[historicalData.length - 1]?.actual,
    }, ...forecastData.slice(1).map((f, i) => {
        const lastHistoryDate = new Date(historicalData[historicalData.length - 1].date);
        const forecastDate = new Date(lastHistoryDate);
        forecastDate.setDate(lastHistoryDate.getDate() + (i + 1));
        
        return {
            ...f,
            timestamp: forecastDate.getTime(),
            displayDate: forecastDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        };
    })] : [])
]
// 3. THE MAGIC FIX: Sort everything by time so the line is smooth
.sort((a, b) => a.timestamp - b.timestamp);

    if (isLoading) return <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>🧠 AI is calculating your SSA forecast...</div>;

    if (error) return <div className="card" style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#fff5f5', color: '#dc2626' }}>⚠️ {error}</div>;

    if (combinedData.length === 0) return <div className="card" style={{ padding: '1.5rem', textAlign: 'center' }}>No data available for predictions yet.</div>;

    return (
        <div className="predictions-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* 2. Smart Recommendation Card */}
            {recommendation && (
                <div className={`recommendation-card severity-${recommendation.severity}`} style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    borderLeft: '5px solid',
                    backgroundColor: recommendation.severity === 'critical' ? '#fff5f5' : recommendation.severity === 'warning' ? '#fffbeb' : '#f0fdf4',
                    borderColor: recommendation.severity === 'critical' ? '#f87171' : recommendation.severity === 'warning' ? '#fbbf24' : '#4ade80',
                    color: recommendation.severity === 'critical' ? '#7f1d1d' : recommendation.severity === 'warning' ? '#78350f' : '#15803d'
                }}>
                    <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 'bold' }}>💡 AI Insight: {recommendation.title}</h3>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem' }}>{recommendation.message}</p>
                </div>
            )}

            <div className="card" style={{ padding: '1.2rem' }}>
                <h2 style={{ margin: '0 0 1rem', fontSize: '1.1rem', color: 'var(--green-800)' }}>Environmental Impact Forecast (SSA Model)</h2>
                <div style={{ minHeight: 300, minWidth: 0, height: 350, width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0} debounce={100}>
                        {/* 3. Changed to ComposedChart to allow Area + Line together */}
                        <ComposedChart data={combinedData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb' }}
                                formatter={(value: any) => value !== null ? value.toFixed(2) : 'N/A'}
                            />
                            <Legend />

                            {/* 4. Shaded Confidence Interval - 95% Confidence Range */}
                            <Area
                                type="monotone"
                                dataKey="upperBoundary"
                                stroke="transparent"
                                fill="#f59e0b"
                                fillOpacity={0.15}
                                name="95% Confidence Range"
                                isAnimationActive={false}
                            />

                            <Area
                                type="monotone"
                                dataKey="lowerBoundary"
                                stroke="transparent"
                                fill="white"
                                fillOpacity={1}
                                name="Lower Bound"
                                isAnimationActive={false}
                            />

                            <Line
                                type="monotone"
                                dataKey="actual"
                                stroke="#10b981"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                name="Historical Carbon"
                            />

                            <Line
                                type="monotone"
                                dataKey="predicted"
                                stroke="#f59e0b"
                                strokeDasharray="5 5"
                                strokeWidth={3}
                                dot={{ r: 4 }}
                                name="Forecasted Carbon"
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                </div>
                <p style={{ fontSize: '0.75rem', color: '#888', fontStyle: 'italic', marginTop: '10px' }}>
                    * The shaded area represents the statistical variance calculated by the Singular Spectrum Analysis algorithm.
                </p>
            </div>
        </div>
    );
};

export default PredictionsTab;