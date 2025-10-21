
import { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';

const AdminProtectedRoute = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
      navigate('/');
    }
  }, [navigate]);

  const user = getCurrentUser();
  if (!user || user.role !== 'admin') {
    return null; // or a loading spinner
  }

  return <Outlet />;
};

export default AdminProtectedRoute;
