import api from './axios';

export const addCompany = (data) => api.post('/companies', data);
export const getAllCompanies = () => api.get('/companies');
export const getEligibleCompanies = (cgpa, branch) =>
  api.get(`/companies/eligible/${cgpa}/${branch}`);
