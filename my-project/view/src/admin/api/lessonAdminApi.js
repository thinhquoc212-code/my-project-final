import adminAxios from './adminAxios';

export default {
  getAll: (courseId, params) => adminAxios.get(`/courses/${courseId}/lessons`, { params }),
  getById: (id) => adminAxios.get(`/lessons/${id}`),
  create: (courseId, data) => adminAxios.post(`/courses/${courseId}/lessons`, data),
  update: (id, data) => adminAxios.put(`/lessons/${id}`, data),
  remove: (id) => adminAxios.delete(`/lessons/${id}`),
};
