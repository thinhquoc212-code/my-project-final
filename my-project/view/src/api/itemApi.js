import apiClient from './axiosConfig';

export function getAll(params) {
  return apiClient.get('/api/items', { params });
}

export default {
  getAll,
};
