import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const ProtectedRoute = () => {
    const { isAuthenticated, loading } = useAuth();

  
    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-primary">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-gold"></div>
                <p className="ml-4 text-gold font-display">Authorizing Access...</p>
            </div>
        );
    }

    
    return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;