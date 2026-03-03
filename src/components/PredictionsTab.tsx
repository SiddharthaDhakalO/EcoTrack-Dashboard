import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import { apiClient } from '../services/api';

// --- ADDED MISSING INTERFACES ---
interface DailyCarbonData {
    date: string;
    actual: number | null;
}

interface ForecastResponse {
    userId: string;
    generatedAt: string;
    forecast: {
        forecastedCarbon: number[];
        confidenceLowerBound?: number[];
        confidenceUpperBound?: number[];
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
}

const PredictionsTab = ({ userId, historicalData }: PredictionsTabProps) => {
    const [forecastData, setForecastData] = useState<ChartDataPoint[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchForecast = async () => {
            if (!userId || historicalData.length === 0) return;
            
            setIsLoading(true);
            setError(null);
            
            try {
                const response = await apiClient.get<ForecastResponse>(
                    `/api/predictions/forecast/${userId}`
                );
                
                const { forecast } = response.data;
                const lastDate = new Date(historicalData[historicalData.length - 1].date);

                // FIXED: Explicitly typed 'val' as number and 'i' as number
                const predictions: ChartDataPoint[] = forecast.forecastedCarbon.map((val: number, i: number) => {
                    const nextDate = new Date(lastDate);
                    nextDate.setDate(lastDate.getDate() + (i + 1));
                    
                    return {
                        date: nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                        predicted: Math.round(val * 100) / 100,
                        actual: null
                    };
                });
                
                setForecastData(predictions);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to generate forecast');
            } finally {
                setIsLoading(false);
            }
        };

        fetchForecast();
    }, [userId, historicalData]);

    // FIXED: Explicitly typed 'd' as DailyCarbonData
    const combinedData: ChartDataPoint[] = [
        ...historicalData.map((d: DailyCarbonData) => ({ 
            date: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            actual: d.actual,
            predicted: null 
        })),
        // Connect history to prediction
        ...(forecastData.length > 0 ? [{
            ...forecastData[0],
            actual: historicalData[historicalData.length - 1]?.actual,
        }, ...forecastData.slice(1)] : [])
    ];

    if (isLoading) return <div className="card" style={{ padding: '1rem', textAlign: 'center' }}>Analysing patterns via ML.NET...</div>;
    if (error) return <div className="card" style={{ padding: '1rem', textAlign: 'center', color: '#bf3d3d' }}>Error: {error}</div>;

    return (
        <div className="card" style={{ padding: '1rem' }}>
            <h2 style={{ margin: '0 0 0.8rem', fontSize: '1rem', color: 'var(--green-800)' }}>7-Day Carbon Forecast</h2>
            <div style={{ height: 340, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={combinedData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line 
                            type="monotone" 
                            dataKey="actual" 
                            stroke="#10b981" 
                            strokeWidth={3} 
                            name="Historical" 
                        />
                        <Line 
                            type="monotone" 
                            dataKey="predicted" 
                            stroke="#f59e0b" 
                            strokeDasharray="5 5" 
                            strokeWidth={3} 
                            name="AI Forecast (ML.NET SSA)" 
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PredictionsTab;
