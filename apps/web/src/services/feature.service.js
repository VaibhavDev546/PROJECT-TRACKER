import api from './api';

export const featureService = {
  list: (moduleId, signal) => api.get(`/modules/${moduleId}/features`, { signal }),
  get: (id, signal) => api.get(`/features/${id}`, { signal }),
  create: (moduleId, body) => api.post(`/modules/${moduleId}/features`, body),
  update: (id, body) => api.put(`/features/${id}`, body),
  setStatus: (id, status) => api.patch(`/features/${id}/status`, { status }),
  reorder: (moduleId, ids) => api.patch(`/modules/${moduleId}/features/reorder`, { ids }),
  remove: (id) => api.delete(`/features/${id}`),
};
