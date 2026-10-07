import api from './api';

export const marksService = {
  async recordBatch(assessmentId, entries) {
    return api.post('/marks/batch', {
      assessmentId,
      entries
    });
  },

  async getByAssessment(assessmentId) {
    return api.get(`/marks/assessment/${assessmentId}`);
  }
};
