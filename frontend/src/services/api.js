import axios from 'axios';

// Ensure this matches your server PORT (default is 5000)
const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Adds the JWT token to authorized requests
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

// Auth Services
export const authService = {
  login: (credentials) => api.post('/users/login', credentials),
  register: (userData) => api.post('/users/register', userData),
};

// Extinguisher Services
export const extinguisherService = {
  getAll: () => api.get('/extinguishers'),
  getById: (id) => api.get(`/extinguishers/${id}`),
  create: (data) => api.post('/extinguishers', data),
  update: (id, data) => api.put(`/extinguishers/${id}`, data),
  delete: (id) => api.delete(`/extinguishers/${id}`),
};

// Maintenance & Inspection Services
export const maintenanceService = {
  logInspection: (data) => api.post('/inspections', data),
  logMaintenance: (data) => api.post('/maintenance', data),
};

// Reporting Services
export const reportService = {
  getCount: () => api.get('/reports/count'),
};

export default api;