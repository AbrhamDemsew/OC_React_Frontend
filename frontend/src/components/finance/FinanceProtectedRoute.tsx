
import { useEffect } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';

const FinanceProtectedRoute = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const user = getCurrentUser();
    if (!user || user.role !== 'finance') {
      navigate('/');
    }
  }, [navigate]);

  const user = getCurrentUser();
  if (!user || user.role !== 'finance') {
    return null; // or a loading spinner
  }

  return <Outlet />;
};

export default FinanceProtectedRoute;
