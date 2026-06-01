import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoggedIn: false,
  login: (payload, legacyToken) => {
    const authData = legacyToken ? { user: payload, token: legacyToken } : payload;

    localStorage.setItem('auth_user', JSON.stringify(authData.user));
    localStorage.setItem('auth_token', authData.token);

    set({
      user: authData.user,
      token: authData.token,
      isLoggedIn: true,
    });
  },
  logout: () => {
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
    set({ user: null, token: null, isLoggedIn: false });
  },
  initAuth: () => {
    const token = localStorage.getItem('auth_token');
    const userJson = localStorage.getItem('auth_user');

    if (!token || !userJson) {
      set({ user: null, token: null, isLoggedIn: false });
      return;
    }

    try {
      set({
        user: JSON.parse(userJson),
        token,
        isLoggedIn: true,
      });
    } catch (error) {
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_token');
      set({ user: null, token: null, isLoggedIn: false });
    }
  },
}));

export default useAuthStore;
