import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth API
export const authAPI = {
  register: (data: any) => api.post('/api/auth/register', data),
  login: (data: any) => api.post('/api/auth/login', data),
  getProfile: () => api.get('/api/auth/profile'),
  updateProfile: (data: any) => api.put('/api/auth/profile', data),
  verifyToken: () => api.get('/api/auth/verify'),
};

// DAO API
export const daoAPI = {
  getCampaigns: () => api.get('/api/dao/campaigns'),
  getCampaignById: (id: string) => api.get(`/api/dao/campaigns/${id}`),
  createCampaign: (data: any) => api.post('/api/dao/campaigns', data),
  updateCampaign: (id: string, data: any) => api.put(`/api/dao/campaigns/${id}`, data),
  deleteCampaign: (id: string) => api.delete(`/api/dao/campaigns/${id}`),
  getAnalytics: () => api.get('/api/dao/analytics'),
};

// Payment API
export const paymentAPI = {
  initiateMpesa: (data: any) => api.post('/api/payments/mpesa/initiate', data),
  verifyPayment: (paymentId: string) => api.get(`/api/payments/verify/${paymentId}`),
  getPaymentHistory: () => api.get('/api/payments/history'),
  createSubscription: (data: any) => api.post('/api/payments/subscription', data),
};

