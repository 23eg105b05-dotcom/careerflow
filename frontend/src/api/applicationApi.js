import api from './axios';

export const applyToCompany = (data) => api.post('/applications', data);
export const getApplicationsByStudent = (studentId) =>
  api.get(`/applications/student/${studentId}`);
export const getAllApplications = () => api.get('/applications');
export const updateApplicationStatus = (id, status) =>
  api.put(`/applications/${id}/status`, { status });
