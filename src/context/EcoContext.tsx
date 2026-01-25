import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Activity } from '../types';
import { activityService } from '../services/activityServices';
import { calculateCarbon } from '../assets/Utility/carbonFngine';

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

    const addActivity = (type: string, duration: number) => {
        const carbonProduced = calculateCarbon(type, duration);
        const newActivity: Activity = {
            id: Date.now(),
            type,
            duration,
            carbonProduced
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
