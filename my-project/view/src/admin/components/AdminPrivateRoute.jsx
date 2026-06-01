import { Navigate } from 'react-router-dom';
import useAdminStore from '../store/useAdminStore';

function AdminPrivateRoute({ children }) {
  const token = useAdminStore((state) => state.adminToken) || localStorage.getItem('admin_token');
  return token ? children : <Navigate to="/admin/login" replace />;
}

export default AdminPrivateRoute;
