import api from './api';

export const moduleService = {
  list: (projectId, signal) => api.get(`/projects/${projectId}/modules`, { signal }),
  get: (id, signal) => api.get(`/modules/${id}`, { signal }),
  create: (projectId, body) => api.post(`/projects/${projectId}/modules`, body),
  update: (id, body) => api.put(`/modules/${id}`, body),
  setStatus: (id, status) => api.patch(`/modules/${id}/status`, { status }),
  reorder: (projectId, ids) => api.patch(`/projects/${projectId}/modules/reorder`, { ids }),
  remove: (id) => api.delete(`/modules/${id}`),
};
