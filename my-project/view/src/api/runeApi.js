import apiClient from './axiosConfig';

export function getAll(params) {
  return apiClient.get('/api/runes', { params });
}

export default {
  getAll,
};
