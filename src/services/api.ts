import axios from 'axios';
import type { Activity } from '../types';
import type { DateSummaryDto } from '../types';

// Use the correct API base URL (not the Swagger URL)
const API_BASE_URL = 'http://localhost:5046/api'; 



export const apiClient = axios.create({
    baseURL: API_BASE_URL, 
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add JWT token to requests if available
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('eco_user_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// const apiClient = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });
export const analyticsApi = {
    getSummary: async (userId: string, range: 'daily' | 'weekly' | 'monthly' | 'yearly') => {
        // Use the interface we just created
        const response = await apiClient.get<DateSummaryDto[]>(`/analytics/summary/${userId}/${range}`);
        return response.data;
    }
};
// export const analyticsApi = {
//     getSummary: async (userId: string, range: 'daily' | 'weekly' | 'monthly' | 'yearly') => {
//         const response = await apiClient.get<DateSummaryDto[]>(`/analytics/summary/${userId}/${range}`);
//         return response.data;
//     }
// };
export const activityApi = {
  // GET all activities from SQL Server
  getActivities: async (userId: string) => {
    const response = await apiClient.get<Activity[]>(`/activities/user/${userId}`);
    return response.data;
  },

  // POST a new activity to SQL Server
  saveActivity: async (activity: Omit<Activity, 'id'>) => {
    const response = await apiClient.post('/activities', activity);
    return response.data;
  },

  // POST bulk activities from extension (Step C: Silent Sync)
  saveBulkActivities: async (activities: Activity[]) => {
    const response = await apiClient.post('/activities/bulk', { activities });
    return response.data;
  },

  // DELETE an activity by ID
  deleteActivity: async (id: number) => {
    const response = await apiClient.delete(`/activities/${id}`);
    return response.data;
  }
};

// Auth API
export const authApi = {
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (username: string, email: string, password: string) => {
    const response = await apiClient.post('/auth/register', { username, email, password });
    return response.data;
  }



};