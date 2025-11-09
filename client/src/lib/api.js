import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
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
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/change-password', data)
};

// Jobs API
export const jobsAPI = {
  getAll: (params) => api.get('/jobs', { params }),
  getById: (id) => api.get(`/jobs/${id}`),
  create: (data) => api.post('/jobs', data),
  update: (id, data) => api.put(`/jobs/${id}`, data),
  delete: (id) => api.delete(`/jobs/${id}`),
  save: (id) => api.post(`/jobs/${id}/save`),
  getSaved: () => api.get('/jobs/user/saved'),
  getMyJobs: (params) => api.get('/jobs/recruiter/my-jobs', { params }),
  getCategories: () => api.get('/jobs/meta/categories'),
  getStats: () => api.get('/jobs/meta/stats')
};

// Applications API
export const applicationsAPI = {
  apply: (data) => api.post('/applications', data),
  getMyApplications: (params) => api.get('/applications/my-applications', { params }),
  getJobApplications: (jobId, params) => api.get(`/applications/job/${jobId}`, { params }),
  getById: (id) => api.get(`/applications/${id}`),
  updateStatus: (id, data) => api.put(`/applications/${id}/status`, data),
  scheduleInterview: (id, data) => api.post(`/applications/${id}/schedule-interview`, data),
  addNote: (id, data) => api.post(`/applications/${id}/notes`, data),
  withdraw: (id) => api.put(`/applications/${id}/withdraw`)
};

// Users API
export const usersAPI = {
  uploadResume: (formData) => api.post('/users/resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadAvatar: (formData) => api.post('/users/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getProfile: (id) => api.get(`/users/${id}`),
  getRecruiter: (id) => api.get(`/users/recruiter/${id}`)
};

// Recommendations API
export const recommendationsAPI = {
  getJobs: (params) => api.get('/recommendations', { params }),
  getSimilar: (jobId, params) => api.get(`/recommendations/similar/${jobId}`, { params }),
  getCandidates: (jobId, params) => api.get(`/recommendations/candidates/${jobId}`, { params })
};

// Analytics API
export const analyticsAPI = {
  getRecruiterDashboard: (params) => api.get('/analytics/recruiter/dashboard', { params }),
  getJobSeekerDashboard: (params) => api.get('/analytics/jobseeker/dashboard', { params }),
  getAdminDashboard: (params) => api.get('/analytics/admin/dashboard', { params })
};

// Video API
export const videoAPI = {
  createRoom: (data) => api.post('/video/create-room', data),
  joinRoom: (roomId) => api.get(`/video/room/${roomId}`),
  endInterview: (data) => api.post('/video/end-interview', data),
  getIceServers: () => api.get('/video/ice-servers')
};

// Notifications API
export const notificationsAPI = {
  getAll: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.put(`/notifications/${id}/read`),
  markAllAsRead: () => api.put('/notifications/mark-all-read'),
  delete: (id) => api.delete(`/notifications/${id}`),
  clearAll: () => api.delete('/notifications/clear-all')
};

export default api;
