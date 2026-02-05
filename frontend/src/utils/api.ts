import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  signup: (data: { email: string; password: string; name: string; role?: string }) =>
    api.post('/auth/signup', data),
  getMe: () => api.get('/auth/me'),
  changePassword: (currentPassword: string, newPassword: string) =>
    api.post('/auth/change-password', { currentPassword, newPassword }),
};

// School Info API
export const schoolInfoApi = {
  get: () => api.get('/school-info'),
  update: (data: any) => api.put('/school-info', data),
};

// Hero API
export const heroApi = {
  get: () => api.get('/hero'),
  getAll: () => api.get('/hero/all'),
  create: (data: any) => api.post('/hero', data),
  update: (id: string, data: any) => api.put(`/hero/${id}`, data),
  delete: (id: string) => api.delete(`/hero/${id}`),
};

// About API
export const aboutApi = {
  get: () => api.get('/about'),
  update: (data: any) => api.put('/about', data),
};

// Features API
export const featuresApi = {
  getAll: () => api.get('/features'),
  getById: (id: string) => api.get(`/features/${id}`),
  create: (data: any) => api.post('/features', data),
  update: (id: string, data: any) => api.put(`/features/${id}`, data),
  delete: (id: string) => api.delete(`/features/${id}`),
};

// Programs API
export const programsApi = {
  getAll: () => api.get('/programs'),
  getById: (id: string) => api.get(`/programs/${id}`),
  create: (data: any) => api.post('/programs', data),
  update: (id: string, data: any) => api.put(`/programs/${id}`, data),
  delete: (id: string) => api.delete(`/programs/${id}`),
};

// Gallery API
export const galleryApi = {
  getAll: () => api.get('/gallery'),
  getCategories: () => api.get('/gallery/categories'),
  create: (data: any) => api.post('/gallery', data),
  update: (id: string, data: any) => api.put(`/gallery/${id}`, data),
  delete: (id: string) => api.delete(`/gallery/${id}`),
};

// Testimonials API
export const testimonialsApi = {
  getAll: () => api.get('/testimonials'),
  create: (data: any) => api.post('/testimonials', data),
  update: (id: string, data: any) => api.put(`/testimonials/${id}`, data),
  delete: (id: string) => api.delete(`/testimonials/${id}`),
};

// Admissions API
export const admissionsApi = {
  get: () => api.get('/admissions'),
  update: (data: any) => api.put('/admissions', data),
};

// Applications API
export const applicationsApi = {
  getAll: () => api.get('/applications'),
  getStats: () => api.get('/applications/stats'),
  updateStatus: (id: string, status: string) =>
    api.put(`/applications/${id}/status`, { status }),
  delete: (id: string) => api.delete(`/applications/${id}`),
};

// Contact API
export const contactApi = {
  getAll: () => api.get('/contact'),
  getStats: () => api.get('/contact/stats'),
  markAsRead: (id: string, isRead: boolean) =>
    api.put(`/contact/${id}/read`, { isRead }),
  delete: (id: string) => api.delete(`/contact/${id}`),
};

// Newsletter API
export const newsletterApi = {
  getAll: () => api.get('/newsletter'),
  getStats: () => api.get('/newsletter/stats'),
  delete: (id: string) => api.delete(`/newsletter/${id}`),
};

// Dashboard API
export const dashboardApi = {
  getStats: () => api.get('/dashboard/stats'),
  getActivity: () => api.get('/dashboard/activity'),
};

// Users API
export const usersApi = {
  getAll: () => api.get('/users'),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.put(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
  resetPassword: (id: string, newPassword: string) =>
    api.post(`/users/${id}/reset-password`, { newPassword }),
};

// Upload API
export const uploadApi = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  delete: (filename: string) => api.delete(`/upload/${filename}`),
};
