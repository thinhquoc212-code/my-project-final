import apiClient from './axiosConfig';

export function getAll(params) {
  return apiClient.get('/api/posts', { params });
}

export function getBySlug(slug) {
  return apiClient.get(`/api/posts/${slug}`);
}

export function getFeatured() {
  return apiClient.get('/api/posts/featured');
}

export default {
  getAll,
  getFeatured,
  getBySlug,
};
