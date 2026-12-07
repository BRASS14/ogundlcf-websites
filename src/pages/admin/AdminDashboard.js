
import React from 'react';
import { Link, Navigate } from 'react-router-dom';

import {
    FaCalendarAlt,
    FaUsers,
    FaBookOpen,
    FaImages,
    FaVideo,
    FaEnvelope,
    FaComments,
    FaClipboardList,
    FaUserShield,
    FaUserPlus,
    FaArrowRight,
    FaUserCircle,
    FaChurch,
    FaChartLine,
} from 'react-icons/fa';

import useAuth from '../../hooks/useAuth';
import Loading from '../../components/Loading';

import './AdminDashboard.css';

const AdminDashboard = () => {
    const {
        user,
        loading,
        isAuthenticated,
    } = useAuth();

    const isSuperAdmin = user?.role === 'super_admin';

    // Authentication check
    if (loading) {
        return (
            <Loading
                message="Loading dashboard..."
                fullScreen
            />
        );
    }

    if (!isAuthenticated || !user) {
        return <Navigate to="/admin/login" replace />;
    }

    // Website statistics.
    // These placeholders will be replaced with Laravel API data.
    const statistics = [
        {
            title: 'Events',
            value: '—',
            icon: FaCalendarAlt,
            color: 'blue',
            path: '/admin/events',
        },
        {
            title: 'Team Members',
            value: '—',
            icon: FaUsers,
            color: 'green',
            path: '/admin/team',
        },
        {
            title: 'Sermons',
            value: '—',
            icon: FaBookOpen,
            color: 'purple',
            path: '/admin/sermons',
        },
        {
            title: 'Gallery Images',
            value: '—',
            icon: FaImages,
            color: 'orange',
            path: '/admin/gallery',
        },
        {
            title: 'Livestreams',
            value: '—',
            icon: FaVideo,
            color: 'teal',
            path: '/admin/livestream',
        },
        
        {
            title: 'Testimonials',
            value: '—',
            icon: FaComments,
            color: 'indigo',
            path: '/admin/testimonials',
        },
        {
            title: 'Form Submissions',
            value: '—',
            icon: FaClipboardList,
            color: 'gold',
            path: '/admin/forms',
        },
    ];

    // Quick actions
    const quickActions = [
        {
            title: 'Manage Events',
            description: 'Create, edit and publish fellowship events.',
            icon: FaCalendarAlt,
            path: '/admin/events',
            color: 'blue',
        },
        {
            title: 'Manage Team',
            description: 'Manage fellowship leaders and team members.',
            icon: FaUsers,
            path: '/admin/team',
            color: 'green',
        },
        {
            title: 'Manage Sermons',
            description: 'Upload and manage sermons and messages.',
            icon: FaBookOpen,
            path: '/admin/sermons',
            color: 'purple',
        },
        {
            title: 'Manage Gallery',
            description: 'Organise fellowship pictures and media.',
            icon: FaImages,
            path: '/admin/gallery',
            color: 'orange',
        },
        {
            title: 'Manage Livestream',
            description: 'Manage livestream links and broadcasts.',
            icon: FaVideo,
            path: '/admin/livestream',
            color: 'teal',
        },
    ];

    return (
        <div className="dlcf-dashboard-content">

            {/* WELCOME SECTION */}
            <section className="dlcf-dashboard-welcome">

                <div className="dlcf-dashboard-welcome-text">

                    <span className="dlcf-dashboard-eyebrow">
                        DLCF WEBSITE ADMINISTRATION
                    </span>

                    <h2>
                        Welcome back, {user.name || 'Administrator'}!
                    </h2>

                    <p>
                        Manage DLCF website content, fellowship
                        activities and digital resources from
                        your administration dashboard.
                    </p>

                    <div className="dlcf-dashboard-welcome-status">
                        <span className="dlcf-status-dot"></span>

                        {isSuperAdmin
                            ? 'Super Admin Account'
                            : 'Administrator Account'}
                    </div>

                </div>

                <FaChurch className="dlcf-dashboard-watermark" />

            </section>

            {/* ACCOUNT OVERVIEW */}
            <section className="dlcf-dashboard-account">

                <div className="dlcf-dashboard-section-heading">
                    <div>
                        <h3>Account Overview</h3>
                        <p>Your administrator account information.</p>
                    </div>
                </div>

                <div className="dlcf-dashboard-account-grid">

                    <div className="dlcf-dashboard-account-card">
                        <div className="dlcf-account-icon">
                            <FaUserCircle />
                        </div>

                        <div>
                            <span>Full Name</span>
                            <strong>{user.name || 'Not available'}</strong>
                        </div>
                    </div>

                    <div className="dlcf-dashboard-account-card">
                        <div className="dlcf-account-icon">
                            <FaEnvelope />
                        </div>

                        <div>
                            <span>Email Address</span>
                            <strong>{user.email || 'Not available'}</strong>
                        </div>
                    </div>

                    <div className="dlcf-dashboard-account-card">
                        <div className="dlcf-account-icon">
                            <FaUserShield />
                        </div>

                        <div>
                            <span>Account Role</span>
                            <strong>
                                {isSuperAdmin
                                    ? 'Super Admin'
                                    : 'Administrator'}
                            </strong>
                        </div>
                    </div>

                </div>

            </section>

            {/* WEBSITE STATISTICS */}
            <section className="dlcf-dashboard-statistics">

                <div className="dlcf-dashboard-section-heading">
                    <div>
                        <h3>Website Overview</h3>
                        <p>Summary of your website management modules.</p>
                    </div>

                    <FaChartLine className="dlcf-statistics-heading-icon" />
                </div>

                <div className="dlcf-statistics-grid">

                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                to={item.path}
                                key={item.title}
                                className="dlcf-statistics-card"
                            >
                                <div className={`dlcf-statistics-icon ${item.color}`}>
                                    <Icon />
                                </div>

                                <div className="dlcf-statistics-info">
                                    <span>{item.title}</span>
                                    <strong>{item.value}</strong>
                                </div>

                                <FaArrowRight className="dlcf-statistics-arrow" />
                            </Link>
                        );
                    })}

                </div>

            </section>

            {/* QUICK ACTIONS */}
            <section className="dlcf-dashboard-actions">

                <div className="dlcf-dashboard-section-heading">
                    <div>
                        <h3>Quick Actions</h3>
                        <p>Quickly access your management tools.</p>
                    </div>
                </div>

                <div className="dlcf-dashboard-actions-grid">

                    {quickActions.map((action) => {
                        const Icon = action.icon;

                        return (
                            <Link
                                to={action.path}
                                key={action.title}
                                className="dlcf-dashboard-action-card"
                            >
                                <div className={`dlcf-action-icon ${action.color}`}>
                                    <Icon />
                                </div>

                                <h4>{action.title}</h4>

                                <p>{action.description}</p>

                                <span>
                                    Open Management <FaArrowRight />
                                </span>
                            </Link>
                        );
                    })}

                </div>

            </section>

            {/* SUPER ADMIN CONTROLS */}
            {isSuperAdmin && (
                <section className="dlcf-super-admin-controls">

                    <div className="dlcf-super-admin-heading">

                        <div className="dlcf-super-admin-main-icon">
                            <FaUserShield />
                        </div>

                        <div>
                            <h3>Super Admin Controls</h3>

                            <p>
                                Manage administrator accounts
                                and control access to the DLCF portal.
                            </p>
                        </div>

                    </div>

                    <div className="dlcf-super-admin-actions">

                        <Link
                            to="/admin/register"
                            className="dlcf-super-admin-action"
                        >
                            <div>
                                <FaUserPlus />
                            </div>

                            <span>
                                <strong>Register Administrator</strong>
                                <small>
                                    Create a new administrator account.
                                </small>
                            </span>

                            <FaArrowRight />
                        </Link>

                        <Link
                            to="/admin/manage-admins"
                            className="dlcf-super-admin-action"
                        >
                            <div>
                                <FaUsers />
                            </div>

                            <span>
                                <strong>Manage Administrators</strong>
                                <small>
                                    View and manage existing administrators.
                                </small>
                            </span>

                            <FaArrowRight />
                        </Link>

                    </div>

                </section>
            )}

        </div>
    );
};

export default AdminDashboard;
