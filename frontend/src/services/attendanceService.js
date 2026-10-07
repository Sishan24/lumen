import api from './api';

export const attendanceService = {
  async recordBatch(subjectId, date, records, session = 'Regular') {
    return api.post('/attendance/batch', {
      subjectId,
      date,
      session,
      records
    });
  }
};
