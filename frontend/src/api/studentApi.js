import api from './axios';

export const registerStudent = (data) => api.post('/students', data);
export const getAllStudents = () => api.get('/students');
