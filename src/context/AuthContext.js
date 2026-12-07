
import React, {
    createContext,
    useCallback,
    useEffect,
    useState,
} from 'react';

import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check authenticated administrator
    const checkAuth = useCallback(async (showLoading = false) => {
        if (showLoading) {
            setLoading(true);
        }

        try {
            const response = await api.get('/api/user');

            const authenticatedUser =
                typeof response.data === 'string'
                    ? JSON.parse(response.data.replace(/^\uFEFF+/, '').trim())
                    : response.data;

            console.log('Authentication response:', authenticatedUser);
            console.log('Authenticated role:', authenticatedUser?.role);

            setUser(authenticatedUser);

            return authenticatedUser;

        } catch (error) {
            console.error(
                'Authentication check failed:',
                error.response?.data || error.message
            );

            setUser(null);

            return null;

        } finally {
            if (showLoading) {
                setLoading(false);
            }
        }
    }, []);

    // Check authentication when application loads
    useEffect(() => {
        checkAuth(true);
    }, [checkAuth]);

    // Administrator login
    const login = useCallback(async (credentials) => {
        try {
            // Get Laravel Sanctum CSRF cookie
            await api.get('/sanctum/csrf-cookie');

            // Authenticate administrator
            const loginResponse = await api.post('/login', credentials);

            console.log('Login response:', loginResponse.data);

            // Retrieve authenticated administrator
            const authenticatedUser = await checkAuth();

            // Verify that user information was retrieved
            if (!authenticatedUser) {
                return {
                    success: false,
                    message: 'Login could not be completed. Please try again.',
                };
            }

            // Normalise role value
            const userRole = String(
                authenticatedUser.role || ''
            ).trim().toLowerCase();

            // Confirm administrator role
            const isAdministrator = [
                'admin',
                'super_admin',
            ].includes(userRole);

            if (!isAdministrator) {
                setUser(null);

                return {
                    success: false,
                    message: 'You do not have permission to access the admin portal.',
                };
            }

            // Confirm account approval
            if (!authenticatedUser.approved_at) {
                setUser(null);

                return {
                    success: false,
                    message: 'Your administrator account has not been approved.',
                };
            }

            // Confirm email verification
            if (!authenticatedUser.email_verified_at) {
                setUser(null);

                return {
                    success: false,
                    message: 'Please verify your email before accessing the dashboard.',
                };
            }

            return {
                success: true,
                user: authenticatedUser,
            };

        } catch (error) {
            console.error(
                'Administrator login failed:',
                error.response?.data || error.message
            );

            setUser(null);

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    'Login failed. Please check your credentials.',
                errors: error.response?.data?.errors || null,
            };
        }
    }, [checkAuth]);

    // Administrator logout
    const logout = useCallback(async () => {
        try {
            await api.post('/logout');

            console.log('Administrator logged out successfully.');

        } catch (error) {
            console.error(
                'Logout failed:',
                error.response?.data || error.message
            );

        } finally {
            setUser(null);
        }
    }, []);

    // Authentication context values
    const value = {
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
        checkAuth,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
