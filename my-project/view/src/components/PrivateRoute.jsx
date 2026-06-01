import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

function PrivateRoute({ children }) {
  const location = useLocation();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const token = useAuthStore((state) => state.token);
  const storedToken = localStorage.getItem('auth_token');

  if (!isLoggedIn && !token && !storedToken) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default PrivateRoute;
