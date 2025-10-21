
import { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';

const StudentProtectedRoute = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== 'student') {
      navigate('/');
    }
  }, [navigate]);

  const user = getCurrentUser();
  if (!user || user.role !== 'student') {
    return null; // or a loading spinner
  }

  return <Outlet />;
};

export default StudentProtectedRoute;
