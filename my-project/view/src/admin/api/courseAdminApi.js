import adminAxios from './adminAxios';
import { resourceApi } from './resourceApi';

export default {
  ...resourceApi('/courses'),
  getCategories: () => adminAxios.get('/course-categories'),
};
