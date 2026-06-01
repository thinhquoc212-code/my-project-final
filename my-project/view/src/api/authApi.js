import apiClient from './axiosConfig';

export function login({ email, password }) {
  return apiClient.post('/api/auth/login', { email, password });
}

export function register({ username, email, password }) {
  return apiClient.post('/api/auth/register', { username, email, password });
}

const authApi = {
  login,
  register,
};

export default authApi;
