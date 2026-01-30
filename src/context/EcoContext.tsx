import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Activity } from '../types';
import { activityService } from '../services/activityServices';
import { calculateCarbon } from '../assets/Utility/carbonFngine';
import { activityApi } from '../services/api';

declare const chrome: any;

interface EcoContextType {
    activities: Activity[];
    addActivity: (type: string, duration: number) => Promise<void>;
    clearActivities: () => void;
    totalCarbon: number;
    isLoading: boolean;
    error: string | null;
}

const EcoContext = createContext<EcoContextType | undefined>(undefined);

const USER_ID = "demo-user-123"; // Temporary until we build Auth

export const EcoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Load initial data from API on mount
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                // Try to load from API first
                const data = await activityApi.getActivities(USER_ID);
                setActivities(data);
                console.log('✅ Loaded activities from API:', data.length);
            } catch (err) {
                console.log('⚠️ API unavailable, using localStorage fallback');
                // Fallback to localStorage if API is down
                const localData = activityService.getAll();
                setActivities(localData);
                setError('Running in offline mode');
            } finally {
                setIsLoading(false);
            }
        };

        loadInitialData();
    }, []);

    // Save to localStorage as backup (for offline functionality)
    useEffect(() => {
        if (!isLoading) {
            activityService.saveAll(activities);
        }
    }, [activities, isLoading]);

    // Load extension data on mount and sync to API
    useEffect(() => {
        const syncExtensionData = async () => {
            if (typeof chrome !== 'undefined' && chrome.storage) {
                chrome.storage.local.get(['ext-activities'], async (result: any) => {
                    const extData = result['ext-activities'] || [];

                    if (extData.length > 0) {
                        console.log(`📊 Found ${extData.length} activities in extension storage`);

                        try {
                            // Save each extension activity to API
                            for (const ex of extData) {
                                const activity = {
                                    userId: USER_ID,
                                    type: ex.type,
                                    duration: 1, // Assume 1 min per visit
                                    carbonProduced: calculateCarbon(ex.type, 1),
                                    timestamp: ex.timestamp || new Date().toISOString(),
                                    serviceName: ex.serviceName
                                };

                                await activityApi.saveActivity(activity);
                                console.log('✅ Synced extension activity to API:', activity);
                            }

                            // Reload all activities from API
                            const updatedList = await activityApi.getActivities(USER_ID);
                            setActivities(updatedList);

                            // Clear extension storage after successful sync
                            chrome.storage.local.set({ 'ext-activities': [] });
                            console.log('✅ Extension storage cleared after sync');
                        } catch (error) {
                            console.error('❌ Failed to sync extension data to API:', error);
                            // Fallback: merge locally
                            const convertedData: Activity[] = extData.map((ex: any) => ({
                                id: ex.id || Date.now() + Math.random(),
                                type: ex.type,
                                duration: 1,
                                carbonProduced: calculateCarbon(ex.type, 1),
                                timestamp: ex.timestamp,
                                source: 'extension' as const,
                                serviceName: ex.serviceName
                            }));

                            setActivities(prev => {
                                const combined = [...prev, ...convertedData];
                                chrome.storage.local.set({ 'ext-activities': [] });
                                return combined;
                            });
                        }
                    }
                });
            }
        };

        // Wait for initial API load before syncing extension data
        if (!isLoading) {
            syncExtensionData();
        }
    }, [isLoading]);

    // Listen for real-time updates from extension via content script
    useEffect(() => {
        const messageListener = async (event: MessageEvent) => {
            // Only accept messages from the extension content script
            if (event.data.source === 'ecotrack-extension' && event.data.type === 'NEW_ACTIVITY') {
                console.log('📨 Dashboard received activity from extension:', event.data);

                const extActivity = event.data.data;
                const duration = 1; // Assume 1 min per visit
                const carbonProduced = calculateCarbon(extActivity.type, duration);

                const newActivity = {
                    userId: USER_ID,
                    type: extActivity.type,
                    duration,
                    carbonProduced,
                    timestamp: extActivity.timestamp || new Date().toISOString(),
                    serviceName: extActivity.serviceName
                };

                try {
                    // Save extension activity to API
                    await activityApi.saveActivity(newActivity);
                    console.log('✅ Extension activity saved to API:', newActivity);

                    // Reload from API to get the server-generated ID
                    const updatedList = await activityApi.getActivities(USER_ID);
                    setActivities(updatedList);
                } catch (error) {
                    console.error('❌ Failed to save extension activity to API:', error);
                    // Fallback to local state
                    const fallbackActivity: Activity = {
                        id: extActivity.id || Date.now(),
                        type: extActivity.type,
                        duration,
                        carbonProduced,
                        timestamp: extActivity.timestamp,
                        source: 'extension' as const,
                        serviceName: extActivity.serviceName
                    };

                    setActivities(prev => {
                        // Prevent duplicates
                        const exists = prev.some(a => a.id === fallbackActivity.id);
                        if (exists) {
                            console.log('⚠️ Duplicate activity ignored:', fallbackActivity.id);
                            return prev;
                        }
                        console.log('✅ Extension activity added locally:', fallbackActivity);
                        return [...prev, fallbackActivity];
                    });
                }
            }
        };

        window.addEventListener('message', messageListener);

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('message', messageListener);
        };
    }, []);

    const addActivity = async (type: string, duration: number) => {
        const carbonProduced = calculateCarbon(type, duration);

        const newActivity = {
            userId: USER_ID,
            type,
            duration,
            carbonProduced,
            timestamp: new Date().toISOString(),
            serviceName: "Manual Entry"
        };

        try {
            // 1. Save to SQL Database via API
            await activityApi.saveActivity(newActivity);
            console.log('✅ Activity saved to API:', newActivity);

            // 2. Reload from API to get the server-generated ID and ensure sync
            const updatedList = await activityApi.getActivities(USER_ID);
            setActivities(updatedList);
            console.log('✅ Activities reloaded from API');
        } catch (error) {
            console.error('❌ Failed to sync with API:', error);
            // Fallback: save locally if API is down
            const fallbackActivity: Activity = {
                id: Date.now(),
                type,
                duration,
                carbonProduced,
                timestamp: new Date().toISOString(),
                source: 'manual'
            };
            setActivities((prev) => [...prev, fallbackActivity]);
            setError('Failed to sync with server. Activity saved locally.');
        }
    };

    const clearActivities = () => {
        setActivities([]);
    };

    const totalCarbon = activities.reduce((sum, a) => sum + a.carbonProduced, 0);

    return (
        <EcoContext.Provider value={{ activities, addActivity, clearActivities, totalCarbon, isLoading, error }}>
            {children}
        </EcoContext.Provider>
    );
};



// Custom hook for easy access
export const useEco = () => {
    const context = useContext(EcoContext);
    if (!context) throw new Error("useEco must be used within EcoProvider");
    return context;
};
