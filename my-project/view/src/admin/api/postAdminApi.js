import adminAxios from './adminAxios';
import { resourceApi } from './resourceApi';

export default {
  ...resourceApi('/posts'),
  getCategories: () => adminAxios.get('/post-categories'),
  setFeatured: (id, isFeatured) => adminAxios.patch(`/posts/${id}/featured`, { is_featured: isFeatured }),
};
