import api from './api';

export const dashboardService = {
  overview: (signal) => api.get('/dashboard/overview', { signal }),
  recentProjects: (limit, signal) => api.get('/dashboard/recent-projects', { params: { limit }, signal }),
  recentActivities: (limit, signal) => api.get('/dashboard/recent-activities', { params: { limit }, signal }),
};
