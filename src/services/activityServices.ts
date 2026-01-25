import type { Activity } from '../types';

const STORAGE_KEY = 'eco-activities';

export const activityService = {
  // Get all activities
  getAll: (): Activity[] => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  },

  // Save all activities
  saveAll: (activities: Activity[]): void => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
  },

  // This is where your API call will go later!
  // Example: return fetch('/api/activities').then(res => res.json());
};