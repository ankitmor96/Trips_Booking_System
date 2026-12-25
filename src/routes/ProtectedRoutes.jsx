import { useContext } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { authContext } from '../context/authContext';
import Loader from '../components/ui/Loder';

const ProtectedRoute = () => {
  const { user, loading } = useContext(authContext);
  const location = useLocation();

  if (loading) {
    return <Loader label="Checking your account..." />;
  }

  if (user === null) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
