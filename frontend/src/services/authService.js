import api from './api';

export const authService = {
  async login(email, password) {
    const data = await api.post('/auth/login', { email, password });
    if (data.accessToken) {
      localStorage.setItem('lumen_token', data.accessToken);
      localStorage.setItem('lumen_user', JSON.stringify(data.user));
    }
    return data;
  },

  async register(registrationData) {
    const data = await api.post('/auth/register', registrationData);
    if (data.accessToken) {
      localStorage.setItem('lumen_token', data.accessToken);
      localStorage.setItem('lumen_user', JSON.stringify(data.user));
    }
    return data;
  },

  async getMe() {
    const user = await api.get('/auth/me');
    localStorage.setItem('lumen_user', JSON.stringify(user));
    return user;
  },

  logout() {
    localStorage.removeItem('lumen_token');
    localStorage.removeItem('lumen_user');
  },

  getCurrentUser() {
    const userStr = localStorage.getItem('lumen_user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  },

  getToken() {
    return localStorage.getItem('lumen_token');
  },

  isAuthenticated() {
    return !!localStorage.getItem('lumen_token');
  }
};
