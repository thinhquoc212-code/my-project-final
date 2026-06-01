import apiClient from './axiosConfig';

export function create(payload) {
  return apiClient.post('/api/payment/create', payload);
}

const paymentApi = {
  create,
};

export default paymentApi;
