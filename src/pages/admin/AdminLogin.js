
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import {
    FaEye,
    FaEyeSlash,
    FaLock,
    FaEnvelope,
} from 'react-icons/fa';

import useAuth from '../../hooks/useAuth';
import Loading from '../../components/Loading';

import './AdminLogin.css';

const AdminLogin = () => {
    const {
        login,
        user,
        loading,
        isAuthenticated,
    } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Check whether the authenticated user is an authorized administrator
    const isAuthorizedAdmin =
        isAuthenticated &&
        user &&
        ['admin', 'super_admin'].includes(user.role) &&
        Boolean(user.approved_at) &&
        Boolean(user.email_verified_at);

    // Redirect only authorized administrators
    useEffect(() => {
        if (!loading && isAuthorizedAdmin) {
            const requestedPath = location.state?.from?.pathname;

            const destination =
                requestedPath?.startsWith('/admin') &&
                requestedPath !== '/admin/login'
                    ? requestedPath
                    : '/admin/dashboard';

            navigate(destination, { replace: true });
        }
    }, [
        loading,
        isAuthorizedAdmin,
        location.state,
        navigate,
    ]);

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError('');
    };

    // Handle administrator login
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        const email = formData.email.trim().toLowerCase();
        const password = formData.password;

        if (!email || !password) {
            setError(
                'Please enter your email address and password.'
            );
            return;
        }

        try {
            setSubmitting(true);

            const result = await login({
                email,
                password,
            });

            if (!result?.success) {
                setError(
                    result?.message ||
                    'Unable to sign in. Please check your credentials.'
                );
                return;
            }

            const authenticatedUser = result.user;

            // Verify administrator role, approval and email verification
            if (
                !authenticatedUser ||
                !['admin', 'super_admin'].includes(
                    authenticatedUser.role
                ) ||
                !authenticatedUser.approved_at ||
                !authenticatedUser.email_verified_at
            ) {
                setError(
                    'Your account is not authorized to access the admin portal.'
                );
                return;
            }

            // Redirect to the requested protected page
            const requestedPath = location.state?.from?.pathname;

            const destination =
                requestedPath?.startsWith('/admin') &&
                requestedPath !== '/admin/login'
                    ? requestedPath
                    : '/admin/dashboard';

            navigate(destination, { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                'Unable to log in. Please try again.'
            );
        } finally {
            setSubmitting(false);
        }
    };

    // Display loading screen while authentication is being checked
    if (loading) {
        return (
            <Loading
                message="Checking administrator account..."
                fullScreen
            />
        );
    }

    // Prevent authorized administrators from seeing the login form
    if (isAuthorizedAdmin) {
        return (
            <Loading
                message="Redirecting to dashboard..."
                fullScreen
            />
        );
    }

    return (
        <div className="admin-login-page">

            <div className="admin-login-card">

                {/* Header */}
                <div className="admin-login-header">

                    <div className="admin-login-logo">
                        DLCF
                    </div>

                    <h2>Admin Portal</h2>

                    <p>
                        Sign in to manage the DLCF website
                    </p>

                </div>

                {/* Error Message */}
                {error && (
                    <div
                        className="alert alert-danger"
                        role="alert"
                    >
                        {error}
                    </div>
                )}

                {/* Login Form */}
                <form onSubmit={handleSubmit}>

                    {/* Email Address */}
                    <div className="admin-login-form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <div className="admin-login-input">

                            <FaEnvelope aria-hidden="true" />

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your admin email"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="username"
                                required
                            />

                        </div>

                    </div>

                    {/* Password */}
                    <div className="admin-login-form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="admin-login-input">

                            <FaLock aria-hidden="true" />

                            <input
                                type={
                                    showPassword
                                        ? 'text'
                                        : 'password'
                                }
                                id="password"
                                name="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(
                                        (previous) => !previous
                                    )
                                }
                                aria-label={
                                    showPassword
                                        ? 'Hide password'
                                        : 'Show password'
                                }
                                aria-pressed={showPassword}
                            >
                                {showPassword
                                    ? <FaEyeSlash />
                                    : <FaEye />
                                }
                            </button>

                        </div>

                    </div>

                    {/* Forgot Password */}
                    <div className="admin-login-options">

                        <Link to="/admin/forgot-password">
                            Forgot Password?
                        </Link>

                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="admin-login-submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? 'Signing in...'
                            : 'Sign In'
                        }
                    </button>

                </form>

                {/* Footer */}
                <div className="admin-login-footer">

                    <p>
                        Authorized DLCF administrators only.
                    </p>

                    <Link
                        to="/"
                        className="back-to-website"
                    >
                        Back to Website
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default AdminLogin;
