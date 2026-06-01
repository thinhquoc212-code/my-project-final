import axios from 'axios';
import { message } from 'antd';
import useAdminStore from '../store/useAdminStore';

const adminAxios = axios.create({
  baseURL: '/api/admin',
});

adminAxios.interceptors.request.use((config) => {
  const token = useAdminStore.getState().adminToken || localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

adminAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAdminStore.getState().logout();
      window.location.href = '/admin/login';
    }
    if (error.response?.status === 403) {
      message.error('Không có quyền thực hiện');
    }
    return Promise.reject(error);
  },
);

export default adminAxios;
