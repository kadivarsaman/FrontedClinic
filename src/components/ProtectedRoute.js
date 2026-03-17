import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    // Not logged in
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Logged in but doesn't have the right role
    // Redirect to a default page based on their role
    switch (user.role) {
      case 'admin': return <Navigate to="/admin" />;
      case 'receptionist': return <Navigate to="/receptionist" />;
      case 'doctor': return <Navigate to="/doctor" />;
      case 'patient': return <Navigate to="/patient" />;
      default: return <Navigate to="/login" />;
    }
  }

  // Authorized
  return children;
};

export default ProtectedRoute;
