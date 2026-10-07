import api from './api';

export const assessmentService = {
  async getAll(classId = null, subjectId = null) {
    const params = {};
    if (classId) params.classId = classId;
    if (subjectId) params.subjectId = subjectId;
    return api.get('/assessments', { params });
  },

  async getById(id) {
    return api.get(`/assessments/${id}`);
  },

  async create(assessmentData) {
    return api.post('/assessments', assessmentData);
  },

  async update(id, assessmentData) {
    return api.put(`/assessments/${id}`, assessmentData);
  },

  async delete(id) {
    return api.delete(`/assessments/${id}`);
  }
};
