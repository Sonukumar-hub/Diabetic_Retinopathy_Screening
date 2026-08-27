import axiosClient from './axiosClient';

export const predictionApi = {
  predict: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return axiosClient.post('/predict', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};