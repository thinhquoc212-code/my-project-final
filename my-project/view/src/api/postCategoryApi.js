import apiClient from './axiosConfig';

export function getAll() {
  return apiClient.get('/api/post-categories');
}

export default {
  getAll,
};
