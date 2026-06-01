import adminAxios from './adminAxios';
import { resourceApi } from './resourceApi';

export default {
  ...resourceApi('/champions'),
  updateVisibility: (id, is_visible) => adminAxios.patch(`/champions/${id}/visibility`, { is_visible }),
};
