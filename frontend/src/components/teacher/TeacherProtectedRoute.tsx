import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { getCurrentUser } from '@/lib/auth';

const TeacherProtectedRoute = () => {
  const user = getCurrentUser();

  if (!user || user.role !== 'teacher') {
    // Redirect to login page if not authenticated or not a teacher
    return <Navigate to="/" replace />;
  }

  // Render the nested routes if authenticated
  return <Outlet />;
};

export default TeacherProtectedRoute;
