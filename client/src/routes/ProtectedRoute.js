import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = () => {
  const { token } = useContext(AuthContext);

  // If there's a token, render the child component (Outlet), otherwise redirect to login
  return token ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;