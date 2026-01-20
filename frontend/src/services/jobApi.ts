import api from './api';

export const getJobs = () => api.get('/jobs');
export const createJob = (data: any) => api.post("/jobs", data);
export const updateJob = (id: string, data: any) => api.put(`/jobs/${id}`, data);
export const deleteJob = (id: string) => api.delete(`/jobs/${id}`);