import adminAxios from './adminAxios';
import { resourceApi } from './resourceApi';

export default {
  ...resourceApi('/users'),
  updateRole: (id, role) => adminAxios.patch(`/users/${id}/role`, { role }),
};
