import api from './api';

export const notesService = {
  list: (moduleId, signal) => api.get(`/modules/${moduleId}/notes`, { signal }),
  get: (id, signal) => api.get(`/notes/${id}`, { signal }),
  create: (moduleId, body) => api.post(`/modules/${moduleId}/notes`, body),
  update: (id, body) => api.put(`/notes/${id}`, body),
  remove: (id) => api.delete(`/notes/${id}`),
};
