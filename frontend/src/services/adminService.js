import api from './api';

export const adminService = {
  async getDashboard() {
    return api.get('/admin/dashboard');
  },

  async getUsers() {
    return api.get('/admin/users');
  },

  async toggleUserStatus(userId) {
    return api.patch(`/admin/users/${userId}/toggle-status`);
  },

  async getClasses() {
    return api.get('/admin/classes');
  },

  async createClass(classData) {
    return api.post('/admin/classes', classData);
  },

  async deleteClass(id) {
    return api.delete(`/admin/classes/${id}`);
  },

  async getSubjects() {
    return api.get('/admin/subjects');
  },

  async createSubject(subjectData) {
    return api.post('/admin/subjects', subjectData);
  },

  async deleteSubject(id) {
    return api.delete(`/admin/subjects/${id}`);
  }
};
