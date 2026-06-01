import apiClient from './axiosConfig';

export function getAll() {
  return apiClient.get('/api/banners');
}

export default {
  getAll,
};
