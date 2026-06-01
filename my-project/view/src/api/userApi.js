import apiClient from './axiosConfig';

export function getProfile() {
  return apiClient.get('/api/user/profile');
}

export function updateProfile(payload) {
  return apiClient.put('/api/user/profile', payload);
}

export function getMyCourses() {
  return apiClient.get('/api/user/courses');
}

export default {
  getProfile,
  updateProfile,
  getMyCourses,
};
