import api from './api';

export const historyService = {
  all: (params, signal) => api.get('/history', { params, signal }),
  project: (id, params, signal) => api.get(`/projects/${id}/history`, { params, signal }),
  module: (id, params, signal) => api.get(`/modules/${id}/history`, { params, signal }),
};
