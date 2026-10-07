import api from './api';

export const notificationService = {
  async getAll() {
    return api.get('/notifications');
  },

  async markAsRead(id) {
    return api.patch(`/notifications/${id}/read`);
  },

  async markAllAsRead() {
    return api.patch('/notifications/read-all');
  }
};
