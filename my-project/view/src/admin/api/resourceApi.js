import adminAxios from './adminAxios';

export function resourceApi(path) {
  return {
    getAll: (params) => adminAxios.get(path, { params }),
    getById: (id) => adminAxios.get(`${path}/${id}`),
    create: (data) => adminAxios.post(path, data),
    update: (id, data) => adminAxios.put(`${path}/${id}`, data),
    remove: (id) => adminAxios.delete(`${path}/${id}`),
    updateStatus: (id, status) => adminAxios.patch(`${path}/${id}/status`, { status }),
  };
}

export default resourceApi;
