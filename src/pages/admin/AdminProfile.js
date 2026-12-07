import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
    FaUserCircle,
    FaEnvelope,
    FaUserShield,
    FaCalendarAlt,
    FaArrowLeft,
    FaLock,
    FaCheckCircle,
} from 'react-icons/fa';

import useAuth from '../../hooks/useAuth';
import Loading from '../../components/Loading';

import './AdminProfile.css';

const AdminProfile = () => {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return <Loading message="Loading administrator profile..." fullScreen />;
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/admin/login" replace />;
    }

    const isSuperAdmin = user.role === 'super_admin';

    const accountDetails = [
        {
            label: 'Full Name',
            value: user.name || 'Not available',
            icon: <FaUserCircle />,
        },
        {
            label: 'Email Address',
            value: user.email || 'Not available',
            icon: <FaEnvelope />,
        },
        {
            label: 'Account Role',
            value: isSuperAdmin ? 'Super Administrator' : 'Administrator',
            icon: <FaUserShield />,
        },
        {
            label: 'Account ID',
            value: user.id ?? 'Not available',
            icon: <FaLock />,
        },
        {
            label: 'Date Joined',
            value: user.created_at
                ? new Date(user.created_at).toLocaleDateString()
                : 'Not available',
            icon: <FaCalendarAlt />,
        },
    ];

    return (
        <div className="admin-profile-page">
            <div className="admin-profile-header">
                <div>
                    <span className="admin-profile-eyebrow">
                        ACCOUNT SETTINGS
                    </span>
                    <h2>My Profile</h2>
                    <p>View your administrator account information.</p>
                </div>

                <Link to="/admin/dashboard" className="admin-profile-back">
                    <FaArrowLeft />
                    Back to Dashboard
                </Link>
            </div>

            <section className="admin-profile-card">
                <div className="admin-profile-banner"></div>

                <div className="admin-profile-identity">
                    <div className="admin-profile-avatar">
                        {user.name
                            ? user.name.charAt(0).toUpperCase()
                            : 'A'}
                    </div>

                    <div className="admin-profile-identity-info">
                        <h3>{user.name || 'Administrator'}</h3>
                        <p>{user.email || 'No email address available'}</p>

                        <span className="admin-profile-role">
                            <FaUserShield />
                            {isSuperAdmin ? 'Super Admin' : 'Administrator'}
                        </span>
                    </div>
                </div>

                <div className="admin-profile-divider"></div>

                <div className="admin-profile-details">
                    <div className="admin-profile-section-heading">
                        <h3>Personal Information</h3>
                        <p>Your registered administrator account details.</p>
                    </div>

                    <div className="admin-profile-details-grid">
                        {accountDetails.map((item) => (
                            <div className="admin-profile-detail" key={item.label}>
                                <div className="admin-profile-detail-icon">
                                    {item.icon}
                                </div>

                                <div>
                                    <span>{item.label}</span>
                                    <strong>{item.value}</strong>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="admin-profile-security">
                    <div className="admin-profile-security-icon">
                        <FaCheckCircle />
                    </div>

                    <div>
                        <h4>Account Access</h4>
                        <p>
                            You are signed in to the DLCF administration portal.
                            Keep your login details secure and do not share your
                            password with anyone.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdminProfile;