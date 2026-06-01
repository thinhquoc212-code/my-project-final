import adminAxios from './adminAxios';

export default {
  getOverview: () => adminAxios.get('/stats/overview'),
  getRevenueChart: (params) => adminAxios.get('/stats/revenue', { params }),
  getNewUsersChart: (params) => adminAxios.get('/stats/users', { params }),
  getTopCourses: () => adminAxios.get('/stats/top-courses'),
  getTopPosts: () => adminAxios.get('/stats/top-posts'),
};
