
import React, { useState } from 'react';
import {
    Link,
    NavLink,
    Outlet,
    useNavigate,
} from 'react-router-dom';

import {
    FaBars,
    FaTimes,
    FaChurch,
    FaHome,
    FaCalendarAlt,
    FaUsers,
    FaBookOpen,
    FaVideo,
    FaImages,
    FaComments,
    FaEnvelope,
    FaClipboardList,
    FaUserPlus,
    FaUserShield,
    FaUserCircle,
    FaSignOutAlt,
} from 'react-icons/fa';

import useAuth from '../hooks/useAuth';
import './AdminLayout.css';

const AdminLayout = () => {
    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState('');

    const isSuperAdmin = user?.role === 'super_admin';

    const menuItems = [
        {
            label: 'Dashboard',
            path: '/admin/dashboard',
            icon: FaHome,
        },
        {
            label: 'Events',
            path: '/admin/events',
            icon: FaCalendarAlt,
        },
        {
            label: 'Team',
            path: '/admin/team',
            icon: FaUsers,
        },
        {
            label: 'Sermons',
            path: '/admin/sermons',
            icon: FaBookOpen,
        },
        {
            label: 'Livestream',
            path: '/admin/livestream',
            icon: FaVideo,
        },
        {
            label: 'Gallery',
            path: '/admin/gallery',
            icon: FaImages,
        },
        {
            label: 'Testimonials',
            path: '/admin/testimonials',
            icon: FaComments,
        },
        {
            label: 'Form Submissions',
            path: '/admin/forms',
            icon: FaClipboardList,
        },
    ];

    const handleLogout = async () => {
        if (loggingOut) return;

        setLoggingOut(true);
        setLogoutError('');

        try {
            await logout();

            navigate('/admin/login', {
                replace: true,
            });
        } catch (error) {
            setLogoutError(
                error.response?.data?.message ||
                'Unable to log out. Please try again.'
            );
        } finally {
            setLoggingOut(false);
        }
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="dlcf-admin-layout">

            {/* SIDEBAR */}
            <aside
                className={`dlcf-admin-sidebar ${
                    sidebarOpen ? 'open' : ''
                }`}
            >
                <div className="dlcf-admin-brand">

                    <div className="dlcf-admin-brand-icon">
                        <FaChurch />
                    </div>

                    <div className="dlcf-admin-brand-text">
                        <strong>DLCF Portal</strong>
                        <span>Administration</span>
                    </div>

                    <button
                        type="button"
                        className="dlcf-admin-close"
                        onClick={closeSidebar}
                        aria-label="Close sidebar"
                    >
                        <FaTimes />
                    </button>
                </div>

                {/* USER ROLE */}
                <div className="dlcf-admin-role">
                    <FaUserShield />

                    <div>
                        <strong>
                            {isSuperAdmin
                                ? 'Super Admin'
                                : 'Administrator'}
                        </strong>

                        <span>
                            {isSuperAdmin
                                ? 'Full administrative access'
                                : 'Website management'}
                        </span>
                    </div>
                </div>

                {/* MAIN NAVIGATION */}
                <nav className="dlcf-admin-navigation">

                    <span className="dlcf-nav-heading">
                        MAIN MENU
                    </span>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/admin/dashboard'}
                                className={({ isActive }) =>
                                    `dlcf-admin-nav-link ${
                                        isActive ? 'active' : ''
                                    }`
                                }
                                onClick={closeSidebar}
                            >
                                <Icon />
                                <span>{item.label}</span>
                            </NavLink>
                        );
                    })}

                    {/* SUPER ADMIN MENU */}
                    {isSuperAdmin && (
                        <>
                            <span className="dlcf-nav-heading super-heading">
                                SUPER ADMINISTRATION
                            </span>

                            <NavLink
                                to="/admin/register"
                                className={({ isActive }) =>
                                    `dlcf-admin-nav-link ${
                                        isActive ? 'active' : ''
                                    }`
                                }
                                onClick={closeSidebar}
                            >
                                <FaUserPlus />
                                <span>Register Administrator</span>
                            </NavLink>

                            <NavLink
                                to="/admin/manage-admins"
                                className={({ isActive }) =>
                                    `dlcf-admin-nav-link ${
                                        isActive ? 'active' : ''
                                    }`
                                }
                                onClick={closeSidebar}
                            >
                                <FaUserShield />
                                <span>Manage Administrators</span>
                            </NavLink>
                        </>
                    )}

                    <span className="dlcf-nav-heading">
                        ACCOUNT
                    </span>

                    <NavLink
                        to="/admin/profile"
                        className={({ isActive }) =>
                            `dlcf-admin-nav-link ${
                                isActive ? 'active' : ''
                            }`
                        }
                        onClick={closeSidebar}
                    >
                        <FaUserCircle />
                        <span>My Profile</span>
                    </NavLink>

                </nav>

                {/* SIDEBAR FOOTER */}
                <div className="dlcf-admin-sidebar-footer">

                    <Link
                        to="/"
                        className="dlcf-admin-nav-link"
                        onClick={closeSidebar}
                    >
                        <FaHome />
                        <span>View Website</span>
                    </Link>

                    <button
                        type="button"
                        className="dlcf-admin-logout"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        <FaSignOutAlt />
                        <span>
                            {loggingOut
                                ? 'Signing out...'
                                : 'Logout'}
                        </span>
                    </button>

                </div>
            </aside>

            {/* MOBILE OVERLAY */}
            {sidebarOpen && (
                <button
                    type="button"
                    className="dlcf-admin-overlay"
                    onClick={closeSidebar}
                    aria-label="Close navigation"
                />
            )}

            {/* MAIN AREA */}
            <div className="dlcf-admin-main">

                {/* TOPBAR */}
                <header className="dlcf-admin-topbar">

                    <div className="dlcf-admin-topbar-left">

                        <button
                            type="button"
                            className="dlcf-admin-menu-toggle"
                            onClick={() =>
                                setSidebarOpen(true)
                            }
                            aria-label="Open navigation"
                            aria-expanded={sidebarOpen}
                        >
                            <FaBars />
                        </button>

                        <div>
                            <h1>DLCF Administration</h1>
                            <p>Website Management Portal</p>
                        </div>

                    </div>

                    <Link
                        to="/admin/profile"
                        className="dlcf-admin-user"
                    >
                        <FaUserCircle />

                        <div>
                            <strong>
                                {user?.name || 'Administrator'}
                            </strong>

                            <span>
                                {isSuperAdmin
                                    ? 'Super Admin'
                                    : 'Administrator'}
                            </span>
                        </div>
                    </Link>

                </header>

                {/* PAGE CONTENT */}
                <main className="dlcf-admin-page-content">

                    {logoutError && (
                        <div
                            className="alert alert-danger"
                            role="alert"
                        >
                            {logoutError}
                        </div>
                    )}

                    <Outlet />

                </main>

                <footer className="dlcf-admin-footer">
                    © {new Date().getFullYear()} DLCF.
                    All Rights Reserved.
                </footer>

            </div>

        </div>
    );
};

export default AdminLayout;
