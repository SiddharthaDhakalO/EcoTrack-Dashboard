import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Activity } from '../types';
import { activityService } from '../services/activityServices';
import { calculateCarbon } from '../assets/Utility/carbonFngine';
import { activityApi, authApi } from '../services/api';

declare const chrome: any;

interface EcoContextType {
    activities: Activity[];
    addActivity: (type: string, duration: number) => Promise<void>;
    clearActivities: () => void;
    totalCarbon: number;
    isLoading: boolean;
    error: string | null;
    user: { id: string; email: string } | null;
    deleteActivity: (id: number) => Promise<void>;
    login: (email: string, password: string) => Promise<void>;
    register: (username: string, email: string, password: string) => Promise<void>;
    logout: () => void;
    dailyGoal: number;
    updateGoal: (newGoal: number) => Promise<void>;
}

const EcoContext = createContext<EcoContextType | undefined>(undefined);

export const EcoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [user, setUser] = useState<{ id: string; email: string } | null>(null);
    const [dailyGoal, setDailyGoal] = useState(() => {
        const saved = localStorage.getItem('eco_daily_goal');
        return saved ? parseFloat(saved) : 0.5;
    });

    const sendLoginHandshake = (userId: string, email: string, token: string) => {
        const payload = {
            source: 'ecotrack-dashboard',
            type: 'USER_LOGIN',
            data: { userId, email, token }
        };

        if (typeof chrome !== 'undefined' && chrome.runtime) {
            try {
                chrome.runtime.sendMessage(payload, () => {
                    if (chrome.runtime.lastError) {
                        console.log('Extension not available (extension may not be loaded)', chrome.runtime.lastError);
                    } else {
                        console.log('✅ Extension notified of login');
                    }
                });
            } catch (extError) {
                console.log('Extension messaging not available:', extError);
            }
        }

        window.postMessage(payload, '*');
    };

    const normalizeActivities = (items: Activity[]): Activity[] => {
        return items.map((activity) => {
            if (activity.duration > 0 && (!activity.carbonProduced || activity.carbonProduced <= 0)) {
                const key = activity.serviceName || activity.type;
                return {
                    ...activity,
                    carbonProduced: calculateCarbon(key, activity.duration)
                };
            }
            return activity;
        });
    };

    const updateGoal = async (newGoal: number) => {
        setDailyGoal(newGoal);
        localStorage.setItem('eco_daily_goal', newGoal.toString());
    };

    // Check if user is already logged in on mount
    useEffect(() => {
        const savedUserId = localStorage.getItem('eco_user_id');
        const savedUserEmail = localStorage.getItem('eco_user_email');
        const savedUserToken = localStorage.getItem('eco_user_token');

        if (savedUserId && savedUserEmail) {
            setUser({ id: savedUserId, email: savedUserEmail });

            if (savedUserToken) {
                sendLoginHandshake(savedUserId, savedUserEmail, savedUserToken);
            }
        }
    }, []);

    // Get current user ID (for backward compatibility)
    const USER_ID = user?.id || "demo-user-123";

    // Login function
    const login = async (email: string, password: string) => {
        try {
            const response = await authApi.login(email, password);
            const loggedInUser = { id: response.userId, email: response.email };

            setUser(loggedInUser);
            sendLoginHandshake(response.userId, response.email, response.token);

            localStorage.setItem('eco_user_id', response.userId);
            localStorage.setItem('eco_user_email', response.email);
            localStorage.setItem('eco_user_token', response.token);
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        }
    };

    // Register function
    const register = async (username: string, email: string, password: string) => {
        try {
            await authApi.register(username, email, password);
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        }
    };

    // Logout function
    const logout = () => {
        setUser(null);

        // Notify extension that user logged out
        if (typeof chrome !== 'undefined' && chrome.runtime) {
            try {
                chrome.runtime.sendMessage({
                    source: 'ecotrack-dashboard',
                    type: 'USER_LOGOUT'
                }, (response: any) => {
                    if (chrome.runtime.lastError) {
                        console.log('Extension not available for logout notification');
                    } else {
                        console.log('✅ Extension notified of logout');
                    }
                });
            } catch (extError) {
                console.log('Extension messaging not available for logout');
            }
        }

        // Fallback: Also send via postMessage
        window.postMessage({
            source: 'ecotrack-dashboard',
            type: 'USER_LOGOUT'
        }, '*');

        localStorage.removeItem('eco_user_id');
        localStorage.removeItem('eco_user_email');
        localStorage.removeItem('eco_user_token');
        setActivities([]);
    };

    // Load initial data from API on mount
    useEffect(() => {
        const loadInitialData = async () => {
            try {
                setIsLoading(true);
                setError(null);

                // Try to load from API first
                const data = await activityApi.getActivities(USER_ID);
                setActivities(normalizeActivities(data));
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
    }, [USER_ID]);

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
                chrome.storage.local.get(['ext-activities', 'ext-pending-activities'], async (result: any) => {
                    // Get both local activities and pending buffered activities
                    const extData = result['ext-activities'] || [];
                    const pendingData = result['ext-pending-activities'] || [];
                    
                    // Combine both sources
                    const allExtActivities = [...extData, ...pendingData];

                    if (allExtActivities.length > 0) {
                        console.log(`📊 Found ${allExtActivities.length} activities (${extData.length} local + ${pendingData.length} pending)`);

                        try {
                            // Save each extension activity to API
                            for (const ex of allExtActivities) {
                               const duration = ex.duration ?? 1;
                                const activity = {
                                    userId: USER_ID,
                                    type: ex.type,
                                    duration,
                                    carbonProduced: ex.carbonProduced ?? calculateCarbon(ex.type, duration),
                                    timestamp: ex.timestamp || new Date().toISOString(),
                                    serviceName: ex.serviceName,
                                    source: 'extension' as const
                                };
                                await activityApi.saveActivity(activity);
                                console.log('✅ Synced extension activity to API:', activity);
                            }

                            // Reload all activities from API
                            const updatedList = await activityApi.getActivities(USER_ID);
                            setActivities(normalizeActivities(updatedList));

                            // Clear both storage locations after successful sync
                            chrome.storage.local.set({ 
                                'ext-activities': [],
                                'ext-pending-activities': []
                            });
                            console.log('✅ Extension storage cleared after sync');
                        } catch (error) {
                            console.error('❌ Failed to sync extension data to API:', error);
                            // Fallback: merge locally
                            const convertedData: Activity[] = allExtActivities.map((ex: any) => {
                                const duration = ex.duration ?? 1;
                                return {
                                    id: ex.id || Date.now() + Math.random(),
                                    type: ex.type,
                                    duration: duration,
                                    carbonProduced: ex.carbonProduced ?? calculateCarbon(ex.type, duration),
                                    timestamp: ex.timestamp,
                                    source: 'extension' as const,
                                    serviceName: ex.serviceName
                                };
                            });

                            setActivities(prev => {
                                const combined = [...prev, ...convertedData];
                                chrome.storage.local.set({ 
                                    'ext-activities': [],
                                    'ext-pending-activities': []
                                });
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
    }, [isLoading, USER_ID]);

    // Listen for real-time updates from extension via content script
    useEffect(() => {
        const messageListener = async (event: MessageEvent) => {
            // Only accept messages from the extension content script
            if (event.data.source === 'ecotrack-extension' && event.data.type === 'NEW_ACTIVITY') {
                console.log('📨 Dashboard received activity from extension:', event.data);

                const extActivity = event.data.data;
                const duration = extActivity.duration ?? 1;
                const carbonProduced = extActivity.carbonProduced ?? calculateCarbon(extActivity.type, duration);

                console.log(`📊 Extension activity: ${extActivity.serviceName} | ${duration}m | ${carbonProduced} kg CO₂e`);

                // Build activity with the correct logged-in user ID
                const newActivity = {
                    userId: USER_ID,
                    type: extActivity.type,
                    duration,
                    carbonProduced,
                    timestamp: extActivity.timestamp || new Date().toISOString(),
                    serviceName: extActivity.serviceName,
                    source: 'extension' as const
                };

                try {
                    // Save to API with the correct userId
                    await activityApi.saveActivity(newActivity);
                    console.log('✅ Extension activity saved to API with userId:', USER_ID);

                    // Reload from API
                    const updatedList = await activityApi.getActivities(USER_ID);
                    setActivities(normalizeActivities(updatedList));

                    // Clear this activity from chrome.storage since it's now in the DB
                    if (typeof chrome !== 'undefined' && chrome.storage) {
                        chrome.storage.local.get(['ext-activities'], (result: any) => {
                            const pending = result['ext-activities'] || [];
                            // Remove the activity we just saved (match by timestamp)
                            const remaining = pending.filter((a: any) => a.timestamp !== extActivity.timestamp);
                            chrome.storage.local.set({ 'ext-activities': remaining });
                        });
                    }
                } catch (error) {
                    console.error('❌ Failed to save extension activity to API:', error);
                    // Fallback to local state (chrome.storage still has the backup)
                    const fallbackActivity: Activity = {
                        id: Date.now(),
                        type: extActivity.type,
                        duration,
                        carbonProduced,
                        timestamp: extActivity.timestamp || new Date().toISOString(),
                        source: 'extension' as const,
                        serviceName: extActivity.serviceName
                    };

                    setActivities(prev => [...prev, fallbackActivity]);
                    console.log('✅ Extension activity added locally (API offline):', fallbackActivity);
                }
            }
        };

        window.addEventListener('message', messageListener);

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('message', messageListener);
        };
    }, [USER_ID]);

    const addActivity = async (type: string, duration: number) => {
        const carbonProduced = calculateCarbon(type, duration);

        const newActivity = {
            userId: USER_ID,
            type,
            duration,
            carbonProduced,
            timestamp: new Date().toISOString(),
            serviceName: "Manual Entry",
            source: 'manual' as const
        };

        try {
            // 1. Save to SQL Database via API
            await activityApi.saveActivity(newActivity);
            console.log('✅ Activity saved to API:', newActivity);

            // 2. Reload from API to get the server-generated ID and ensure sync
            const updatedList = await activityApi.getActivities(USER_ID);
            setActivities(normalizeActivities(updatedList));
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

    const deleteActivity = async (id: number) => {
        try {
            await activityApi.deleteActivity(id);
            setActivities(prev => prev.filter(a => a.id !== id));
        } catch (error) {
            console.error('Failed to delete activity:', error);
            throw error;
        }
    };

    const totalCarbon = activities.reduce((sum, a) => sum + a.carbonProduced, 0);

    return (
        <EcoContext.Provider value={{
            activities,
            addActivity,
            clearActivities,
            deleteActivity,
            totalCarbon,
            isLoading,
            error,
            user,
            login,
            register,
            logout,
            dailyGoal,
            updateGoal
        }}>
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
