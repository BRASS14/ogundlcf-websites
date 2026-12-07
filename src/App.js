
import React, { lazy, Suspense, useEffect } from 'react';

import {
    Routes,
    Route,
    useLocation,
    Outlet,
    Navigate,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';

import './App.css';

// ======================================
// PUBLIC PAGES
// ======================================

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Team = lazy(() => import('./pages/Team'));
const Sermons = lazy(() => import('./pages/Sermons'));
const Livestream = lazy(() => import('./pages/Livestream'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Contact = lazy(() => import('./pages/Contact'));
const Events = lazy(() => import('./pages/Events'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Form = lazy(() => import('./pages/Form'));
const NotFound = lazy(() => import('./pages/NotFound'));

// ======================================
// ADMIN PAGES
// ======================================

const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminRegister = lazy(() => import('./pages/admin/AdminRegister'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));

const ManageEvents = lazy(() => import('./pages/admin/ManageEvents'));
const AdminTeam = lazy(() => import('./pages/admin/ManageTeam'));
const ManageSermons = lazy(() => import('./pages/admin/ManageSermons'));
const ManageLivestream = lazy(() => import('./pages/admin/ManageLivestream'));
const ManageGallery = lazy(() => import('./pages/admin/ManageGallery'));
const ManageTestimonials = lazy(() => import('./pages/admin/ManageTestimonies'));
const ManageForms = lazy(() => import('./pages/admin/ManageForms'));

const AdminProfile = lazy(() => import('./pages/admin/AdminProfile'));
const ManageAdmins = lazy(() => import('./pages/admin/ManageAdmins'));

// ======================================
// SCROLL TO TOP
// ======================================

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'auto',
        });
    }, [pathname]);

    return null;
}

// ======================================
// ERROR BOUNDARY
// ======================================

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false,
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true,
        };
    }

    componentDidCatch(error, errorInfo) {
        console.error(
            'Page rendering error:',
            error,
            errorInfo
        );
    }

    render() {
        if (this.state.hasError) {
            return (
                <section className="error-page">
                    <div className="error-card">
                        <span className="error-icon">!</span>

                        <h2>Something went wrong</h2>

                        <p>
                            We couldn't display this page.
                            Please try again.
                        </p>

                        <button
                            className="primary-button"
                            onClick={() => window.location.reload()}
                        >
                            Reload page
                        </button>
                    </div>
                </section>
            );
        }

        return this.props.children;
    }
}

// ======================================
// LOADING SCREEN
// ======================================

function PageLoader() {
    return (
        <div
            className="page-loader"
            role="status"
            aria-live="polite"
        >
            <div className="loader-logo">DLCF</div>

            <div className="loader-spinner" />

            <p>Preparing your experience...</p>
        </div>
    );
}

// ======================================
// PUBLIC WEBSITE LAYOUT
// ======================================

function PublicLayout() {
    return (
        <div className="app-shell">

            <header className="site-header">
                <Navbar />
            </header>

            <main className="site-main">
                <Outlet />
            </main>

            <Footer />

        </div>
    );
}

// ======================================
// TEMPORARY ADMIN PAGE
// ======================================

function AdminComingSoon({ title }) {
    return (
        <div className="admin-coming-soon">

            <h2>{title}</h2>

            <p>
                This management module is currently
                being developed.
            </p>

        </div>
    );
}

// ======================================
// APPLICATION ROUTES
// ======================================

function AppRoutes() {
    return (
        <Routes>

            {/* ==================================
                PUBLIC WEBSITE
            ================================== */}

            <Route element={<PublicLayout />}>

                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/team" element={<Team />} />
                <Route path="/sermons" element={<Sermons />} />
                <Route path="/livestream" element={<Livestream />} />
                <Route path="/testimonials" element={<Testimonials />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/events" element={<Events />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/form" element={<Form />} />

            </Route>

            {/* ==================================
                ADMIN LOGIN
            ================================== */}

            <Route
                path="/admin/login"
                element={<AdminLogin />}
            />

            {/* ==================================
                PROTECTED ADMIN ROUTES
                ADMIN AND SUPER ADMIN
            ================================== */}

            <Route
                element={
                    <ProtectedRoute
                        allowedRoles={['admin', 'super_admin']}
                    />
                }
            >

                <Route
                    path="/admin"
                    element={<AdminLayout />}
                >

                    {/* DEFAULT DASHBOARD */}

                    <Route
                        index
                        element={
                            <Navigate
                                to="dashboard"
                                replace
                            />
                        }
                    />

                    <Route
                        path="dashboard"
                        element={<AdminDashboard />}
                    />

                    {/* ADMIN REGISTRATION */}

                    <Route
                        path="register"
                        element={<AdminRegister />}
                    />

                    {/* WEBSITE MANAGEMENT */}

                    <Route
                        path="events"
                        element={<ManageEvents />}
                    />

                    <Route
                        path="team"
                        element={<AdminTeam />}
                    />

                    <Route
                        path="sermons"
                        element={<ManageSermons />}
                    />

                    <Route
                        path="livestream"
                        element={<ManageLivestream />}
                    />

                    <Route
                        path="gallery"
                        element={<ManageGallery />}
                    />

                    <Route
                        path="testimonials"
                        element={<ManageTestimonials />}
                    />

                    {/* CONTACT MESSAGES */}

                    <Route
                        path="contact"
                        element={
                            <AdminComingSoon
                                title="Manage Contact Messages"
                            />
                        }
                    />

                    {/* FORM SUBMISSIONS */}

                    <Route
                        path="forms"
                        element={<ManageForms />}
                    />

                    {/* ADMIN PROFILE */}

                    <Route
                        path="profile"
                        element={<AdminProfile />}
                    />

                    {/* ==================================
                        SUPER ADMIN ONLY
                    ================================== */}

                    <Route
                        element={
                            <ProtectedRoute
                                allowedRoles={['super_admin']}
                            />
                        }
                    >

                        <Route
                            path="manage-admins"
                            element={<ManageAdmins />}
                        />

                        <Route
                            path="approvals"
                            element={
                                <AdminComingSoon
                                    title="Administrator Approvals"
                                />
                            }
                        />

                    </Route>

                </Route>

            </Route>

            {/* ==================================
                404 NOT FOUND
            ================================== */}

            <Route
                path="*"
                element={<NotFound />}
            />

        </Routes>
    );
}

// ======================================
// MAIN APPLICATION
// ======================================

function App() {
    return (
        <>
            <ScrollToTop />

            <ErrorBoundary>

                <Suspense fallback={<PageLoader />}>
                    <AppRoutes />
                </Suspense>

            </ErrorBoundary>
        </>
    );
}

export default App;
