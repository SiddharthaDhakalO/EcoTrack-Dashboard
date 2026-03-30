import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer, Area, ComposedChart } from 'recharts';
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
                const response = await apiClient.get<ForecastResponse>(`/api/predictions/forecast/${userId}`);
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

    // const combinedData: ChartDataPoint[] = [
    //     ...historicalData.map((d) => ({
    //         date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    //         actual: d.actual,
    //         predicted: null,
    //         lowerBoundary: null,
    //         upperBoundary: null
    //     })),
    //     ...(forecastData.length > 0 ? [{
    //         ...forecastData[0],
    //         actual: historicalData[historicalData.length - 1]?.actual,
    //     }, ...forecastData.slice(1)] : [])
    // ];

    const combinedData: ChartDataPoint[] = [
    ...historicalData.map((d) => ({
        date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        timestamp: new Date(d.date).getTime(), // Add a timestamp for sorting
        actual: d.actual,
        predicted: null,
        lowerBoundary: null,
        upperBoundary: null
    })),
    ...(forecastData.length > 0 ? [{
        ...forecastData[0],
        timestamp: new Date(historicalData[historicalData.length - 1].date).getTime(),
        actual: historicalData[historicalData.length - 1]?.actual,
    }, ...forecastData.slice(1).map((f, i) => ({
        ...f,
        // Calculate timestamp for forecast days
        timestamp: new Date(historicalData[historicalData.length - 1].date).getTime() + (86400000 * (i + 1))
    }))] : [])
].sort((a, b) => a.timestamp - b.timestamp); // Ensure chronological order

    if (isLoading) return <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>🧠 AI is calculating your SSA forecast...</div>;

    return (
        <div className="predictions-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

            {/* 2. Smart Recommendation Card */}
            {recommendation && (
                <div className={`recommendation-card severity-${recommendation.severity}`} style={{
                    padding: '1rem',
                    borderRadius: '8px',
                    borderLeft: '5px solid',
                    backgroundColor: recommendation.severity === 'critical' ? '#fff5f5' : recommendation.severity === 'warning' ? '#fffbeb' : '#f0fdf4',
                    borderColor: recommendation.severity === 'critical' ? '#f87171' : recommendation.severity === 'warning' ? '#fbbf24' : '#4ade80'
                }}>
                    <h3 style={{ margin: 0, fontSize: '0.9rem', fontWeight: 'bold' }}>💡 AI Insight: {recommendation.title}</h3>
                    <p style={{ margin: '0.4rem 0 0', fontSize: '0.85rem', color: '#444' }}>{recommendation.message}</p>
                </div>
            )}

            <div className="card" style={{ padding: '1.2rem' }}>
                <h2 style={{ margin: '0 0 1rem', fontSize: '1.1rem', color: 'var(--green-800)' }}>Environmental Impact Forecast (SSA Model)</h2>
                <div style={{ height: 350, width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        {/* 3. Changed to ComposedChart to allow Area + Line together */}
                        <ComposedChart data={combinedData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip />
                            <Legend />

                            {/* 4. Shaded Confidence Interval Area */}
                            <Area
                                type="monotone"
                                dataKey={(data) => [data.lowerBoundary, data.upperBoundary]}
                                stroke="none"
                                fill="#f59e0b"
                                fillOpacity={0.1}
                                name="95% Confidence Range"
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