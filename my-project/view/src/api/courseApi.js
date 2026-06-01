import apiClient from './axiosConfig';

export function getAll({ page, limit }) {
  return apiClient.get('/api/courses', {
    params: { page, limit },
  });
}

export function getById(id) {
  return apiClient.get(`/api/courses/${id}`);
}

export function getDetail(id) {
  return apiClient.get(`/api/courses/${id}/detail`);
}

export function getFiltered(params) {
  const filteredParams = Object.fromEntries(
    Object.entries(params || {}).filter(([, value]) => value !== '' && value != null),
  );

  return apiClient.get('/api/courses/filter', {
    params: filteredParams,
  });
}

export function enroll(courseId) {
  return apiClient.post('/api/enrollments', {
    course_id: courseId,
  });
}

export function addReview(courseId, payload) {
  return apiClient.post(`/api/courses/${courseId}/review`, payload);
}

export function getMyReview(courseId) {
  return apiClient.get(`/api/courses/${courseId}/my-review`);
}

export function addComment(courseId, payload) {
  return apiClient.post(`/api/courses/${courseId}/comment`, payload);
}

const courseApi = {
  getAll,
  getById,
  getDetail,
  getFiltered,
  enroll,
  addReview,
  getMyReview,
  addComment,
};

export default courseApi;
