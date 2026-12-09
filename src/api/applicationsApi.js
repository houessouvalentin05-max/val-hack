import axiosClient from './axiosClient';

export const getAllApplications = async () => {
  const response = await axiosClient.get('/applications');
  return response.data;
};

export const getApplicationById = async (id) => {
  const response = await axiosClient.get(`/applications/${id}`);
  return response.data;
};

export const createApplication = async (newApp) => {
  const response = await axiosClient.post('/applications', newApp);
  return response.data;
};

export const updateApplication = async (id, updatedFields) => {
  const response = await axiosClient.patch(`/applications/${id}`, updatedFields);
  return response.data;
};

export const deleteApplication = async (id) => {
  await axiosClient.delete(`/applications/${id}`);
};
