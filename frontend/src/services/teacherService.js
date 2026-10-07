import api from './api';

export const teacherService = {
  async getDashboard() {
    return api.get('/teacher/dashboard');
  },

  async getStudents(classId = null, search = '') {
    const params = {};
    if (classId) params.classId = classId;
    if (search) params.search = search;
    return api.get('/teacher/students', { params });
  },

  async getSubjects() {
    return api.get('/teacher/subjects');
  }
};
