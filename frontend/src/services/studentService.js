import api from './api';

export const studentService = {
  async getProfile(studentId) {
    return api.get(`/students/${studentId}`);
  },

  async getDashboard(studentId) {
    return api.get(`/students/${studentId}/dashboard`);
  },

  async getAttendance(studentId) {
    return api.get(`/students/${studentId}/attendance`);
  },

  async getMarks(studentId) {
    return api.get(`/students/${studentId}/marks`);
  },

  async getPerformance(studentId) {
    return api.get(`/students/${studentId}/performance`);
  },

  async getSubjects(studentId) {
    return api.get(`/students/${studentId}/subjects`);
  },

  async getAcademicJourney(studentId) {
    return api.get(`/students/${studentId}/academic-journey`);
  }
};
