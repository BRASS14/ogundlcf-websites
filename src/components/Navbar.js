
import React, { useState, useEffect } from "react";
import {
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";

import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaBars,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

import Logo from "../assets/logo.jpg";
import "./Navbar.css";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Team", path: "/team" },
  { name: "Sermons", path: "/sermons" },
  { name: "Livestream", path: "/livestream" },
  { name: "Events", path: "/events" },
  { name: "Gallery", path: "/gallery" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

const socialLinks = [
  {
    name: "WhatsApp",
    url: "https://wa.me/2348001234567",
    Icon: FaWhatsapp,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61551913088696",
    Icon: FaFacebookF,
  },
  {
    name: "Instagram",
    url: "https://instagram.com/dlcf",
    Icon: FaInstagram,
  },
  {
    name: "YouTube",
    url: "https://youtube.com/dlcf",
    Icon: FaYoutube,
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="dlcf-topbar">
        <div className="dlcf-nav-container dlcf-topbar-inner">
          <p className="dlcf-topbar-message">
            <span className="topbar-dot" />
            Growing in grace, truth and the knowledge of Christ.
          </p>

          <div className="dlcf-topbar-socials">
            {socialLinks.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      <header className="dlcf-header">
        <nav
          className="dlcf-navbar dlcf-nav-container"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className="dlcf-brand"
            onClick={closeMenu}
            aria-label="DLCF home"
          >
            <img
              src={Logo}
              alt="DLCF logo"
              className="dlcf-logo"
            />

            <span className="dlcf-brand-text">
              <strong>DLCF</strong>
              <small>Deeper Life Corpers Fellowship</small>
            </span>
          </Link>

          <button
            type="button"
            className="dlcf-menu-toggle"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="dlcf-navigation"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

          <div
            className={`dlcf-nav-content ${isOpen ? "is-open" : ""}`}
            id="dlcf-navigation"
          >
            <ul className="dlcf-nav-links">
              {navItems.map(({ name, path }) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === "/"}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      isActive ? "dlcf-nav-link active" : "dlcf-nav-link"
                    }
                  >
                    {name}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="dlcf-mobile-socials">
              {socialLinks.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                >
                  <Icon />
                </a>
              ))}
            </div>

            <Link
              to="/form"
              className="dlcf-join-button"
              onClick={closeMenu}
            >
              Join Us <FaArrowRight />
            </Link>
          </div>
        </nav>
      </header>

      {isOpen && (
        <button
          type="button"
          className="dlcf-menu-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
    </>
  );
};

export default Navbar;
