
import React from 'react';
import {
    Navigate,
    Outlet,
    useLocation,
} from 'react-router-dom';

import useAuth from '../hooks/useAuth';
import Loading from './Loading';

const ProtectedRoute = ({
    allowedRoles = ['admin', 'super_admin'],
}) => {
    const { user, loading, isAuthenticated } = useAuth();
    const location = useLocation();

    // Wait until authentication check is complete
    if (loading) {
        return (
            <Loading
                message="Verifying your account..."
                fullScreen
            />
        );
    }

    // Redirect unauthenticated users
    if (!isAuthenticated || !user) {
        return (
            <Navigate
                to="/admin/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Verify administrator role
    if (!allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    // Verify account approval and email verification
    if (!user.approved_at || !user.email_verified_at) {
        return <Navigate to="/admin/login" replace />;
    }

    // Render protected child routes
    return <Outlet />;
};

export default ProtectedRoute;
