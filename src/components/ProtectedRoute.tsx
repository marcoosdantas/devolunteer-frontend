import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

interface ProtectedRouteProps {
  allowedUserTypes: ('ONG' | 'VOLUNTEER')[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedUserTypes }) => {
  const { user } = useAuth();

  if (!user) {
    
    return <Navigate to="/login" replace />;
  }

  if (!allowedUserTypes.includes(user.userType as 'ONG' | 'VOLUNTEER')) {
    
    
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
