import axios from 'axios';
import toast from 'react-hot-toast';
import useAuthStore from '../store/useAuthStore';

const apiClient = axios.create({
  baseURL: '/',
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token || localStorage.getItem('auth_token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const isBanned = error.response?.status === 403 && error.response?.data?.error === 'Tài khoản bị khoá';

    if (error.response?.status === 401 || isBanned) {
      if (isBanned) {
        toast.error('Tài khoản của bạn đã bị khoá');
      }
      useAuthStore.getState().logout();

      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
