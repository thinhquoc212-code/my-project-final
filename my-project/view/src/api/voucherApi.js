import apiClient from './axiosConfig';

export function validate(payload) {
  return apiClient.post('/api/vouchers/validate', payload);
}

export default {
  validate,
};
