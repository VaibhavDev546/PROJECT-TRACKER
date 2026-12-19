import api from './api';

export const projectService = {
  list: (params, signal) => api.get('/projects', { params, signal }),
  // Every project, for dropdowns (the API returns at most 100 per page).
  async all(signal) {
    const items = [];
    for (let page = 1; ; page += 1) {
      const res = await api.get('/projects', { params: { page, limit: 100 }, signal });
      items.push(...res.data);
      if (page >= res.pagination.totalPages) return items;
    }
  },
  get: (id, signal) => api.get(`/projects/${id}`, { signal }),
  create: (body) => api.post('/projects', body),
  update: (id, body) => api.put(`/projects/${id}`, body),
  setStatus: (id, status) => api.patch(`/projects/${id}/status`, { status }),
  remove: (id) => api.delete(`/projects/${id}`),
};
