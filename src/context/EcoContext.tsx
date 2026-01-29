import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Activity } from '../types';
import { activityService } from '../services/activityServices';
import { calculateCarbon } from '../assets/Utility/carbonFngine';

declare const chrome: any;

interface EcoContextType {
    activities: Activity[];
    addActivity: (type: string, duration: number) => void;
    clearActivities: () => void;
    totalCarbon: number;
}


const EcoContext = createContext<EcoContextType | undefined>(undefined);

export const EcoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [activities, setActivities] = useState<Activity[]>(activityService.getAll());

    useEffect(() => {
        activityService.saveAll(activities);
    }, [activities]);

    // Load extension data on mount
    useEffect(() => {
        if (typeof chrome !== 'undefined' && chrome.storage) {
            chrome.storage.local.get(['ext-activities'], (result: any) => {
                const extData = result['ext-activities'] || [];

                if (extData.length > 0) {
                    // Map extension raw data to our Activity Type
                    const convertedData: Activity[] = extData.map((ex: any) => ({
                        id: ex.id || Date.now() + Math.random(),
                        type: ex.type,
                        duration: 1, // Assume 1 min per visit
                        carbonProduced: calculateCarbon(ex.type, 1),
                        timestamp: ex.timestamp,
                        source: 'extension' as const,
                        serviceName: ex.serviceName
                    }));

                    // Merge and save
                    setActivities(prev => {
                        const combined = [...prev, ...convertedData];
                        // Clear extension storage after grabbing to avoid duplicates
                        chrome.storage.local.set({ 'ext-activities': [] });
                        return combined;
                    });
                }
            });
        }
    }, []);

    // Listen for real-time updates from extension via content script
    useEffect(() => {
        const messageListener = (event: MessageEvent) => {
            // Only accept messages from the extension content script
            if (event.data.source === 'ecotrack-extension' && event.data.type === 'NEW_ACTIVITY') {
                console.log('📨 Dashboard received activity from extension:', event.data);

                const extActivity = event.data.data;
                const newActivity: Activity = {
                    id: extActivity.id || Date.now(),
                    type: extActivity.type,
                    duration: 1, // Assume 1 min per visit
                    carbonProduced: calculateCarbon(extActivity.type, 1),
                    timestamp: extActivity.timestamp,
                    source: 'extension' as const,
                    serviceName: extActivity.serviceName
                };

                setActivities(prev => {
                    // Prevent duplicates
                    const exists = prev.some(a => a.id === newActivity.id);
                    if (exists) {
                        console.log('⚠️ Duplicate activity ignored:', newActivity.id);
                        return prev;
                    }
                    console.log('✅ New activity added to dashboard:', newActivity);
                    return [...prev, newActivity];
                });
            }
        };

        window.addEventListener('message', messageListener);

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('message', messageListener);
        };
    }, []);

    const addActivity = (type: string, duration: number) => {
        const carbonProduced = calculateCarbon(type, duration);
        const newActivity: Activity = {
            id: Date.now(),
            type,
            duration,
            carbonProduced,
            timestamp: new Date().toISOString(),
            source: 'manual'
        };
        setActivities((prev) => [...prev, newActivity]);
    };

    const clearActivities = () => {
        setActivities([]);
    };

    const totalCarbon = activities.reduce((sum, a) => sum + a.carbonProduced, 0);

    return (
        <EcoContext.Provider value={{ activities, addActivity, clearActivities, totalCarbon }}>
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
