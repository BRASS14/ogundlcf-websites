
import React, { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Lazy-loaded pages
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Team = lazy(() => import("./pages/Team"));
const Sermons = lazy(() => import("./pages/Sermons"));
const Livestream = lazy(() => import("./pages/Livestream"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Contact = lazy(() => import("./pages/Contact"));
const Events = lazy(() => import("./pages/Events"));
const Gallery = lazy(() => import("./pages/Gallery"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Form = lazy(() => import("./pages/Form"));

// Scroll to the top whenever the page changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

// Reusable error boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Page rendering error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-page">
          <div className="error-card">
            <span className="error-icon">!</span>
            <h2>Something went wrong</h2>
            <p>
              We couldn't display this page. Please try again.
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

// Modern loading screen
function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="loader-logo">DLCF</div>
      <div className="loader-spinner" />
      <p>Preparing your experience...</p>
    </div>
  );
}

// Application routes
function AppRoutes() {
  return (
    <Routes>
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
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />

      <div className="app-shell">
        <header className="site-header">
          <Navbar />
        </header>

        <ErrorBoundary>
          <Suspense fallback={<PageLoader />}>
            <main className="site-main">
              <AppRoutes />
            </main>
          </Suspense>
        </ErrorBoundary>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
