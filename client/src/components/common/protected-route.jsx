/**
 * @file protected-route.jsx
 * @description Secure route wrapper checking authentication and administrative privileges
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * Route protection wrapper
 * @param {Object} props
 * @param {React.ReactNode} props.children - Target children route
 * @param {boolean} [props.adminOnly=false] - Enforces admin role check
 */
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const location = useLocation();
  const { isAuthenticated, user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-primary-500 border-dark-800" />
      </div>
    );
  }

  // Redirect to login if unauthenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Redirect to Home if authenticated user attempts to access an admin page
  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
export { ProtectedRoute };
