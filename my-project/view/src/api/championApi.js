import apiClient from './axiosConfig';

export function getAll(params) {
  return apiClient.get('/api/champions', { params });
}

export function search(name) {
  return apiClient
    .get('/api/champions/search', {
      params: { name },
    })
    .then((response) => response.data.data || [])
    .catch((error) => {
      if (!error.response) {
        throw new Error('Không thể kết nối server');
      }

      throw error;
    });
}

export function getTierList(lane) {
  return apiClient.get('/api/champions/tierlist', {
    params: lane ? { lane } : undefined,
  });
}

export function getSpotlight(lane) {
  return apiClient.get('/api/champions/spotlight', {
    params: lane ? { lane } : undefined,
  });
}

export function getById(id) {
  return apiClient.get(`/api/champions/${id}`);
}

export function getDetail(nameSlug, lane = 'ADC') {
  return apiClient.get(`/api/champions/${nameSlug}/detail`, {
    params: { lane },
  });
}

const championApi = {
  getAll,
  search,
  getTierList,
  getSpotlight,
  getById,
  getDetail,
};

export default championApi;
