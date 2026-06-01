import { create } from 'zustand';

const useAdminStore = create((set) => ({
  adminUser: JSON.parse(localStorage.getItem('admin_user') || 'null'),
  adminToken: localStorage.getItem('admin_token'),
  login: ({ user, token }) => {
    localStorage.setItem('admin_user', JSON.stringify(user));
    localStorage.setItem('admin_token', token);
    set({ adminUser: user, adminToken: token });
  },
  logout: () => {
    localStorage.removeItem('admin_user');
    localStorage.removeItem('admin_token');
    set({ adminUser: null, adminToken: null });
  },
}));

export default useAdminStore;
