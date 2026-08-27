import axiosClient from './axiosClient';

export const historyApi = {
  getHistory: () => axiosClient.get('/history'),
  getHistoryById: (id) => axiosClient.get(`/history/${id}`),
  deleteHistoryById: (id) => axiosClient.delete(`/history/${id}`),
};