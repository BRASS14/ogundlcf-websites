
import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
    FaWhatsapp,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaBars,
    FaTimes,
    FaArrowRight,
    FaLock
} from "react-icons/fa";

import Logo from "../assets/logo.jpg";
import DlcFLogo from "../assets/dlcf.png";

import "./Navbar.css";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    // Navigation links
    const navItems = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Team", path: "/team" },
        { name: "Sermons", path: "/sermons" },
        { name: "Livestream", path: "/livestream" },
        { name: "Events", path: "/events" },
        { name: "Gallery", path: "/gallery" },
        { name: "Testimonials", path: "/testimonials" },
        { name: "Contact", path: "/contact" }
    ];

    // Social media links
    const socialLinks = [
        {
            name: "WhatsApp",
            url: "https://wa.me/2348001234567",
            icon: <FaWhatsapp />
        },
        {
            name: "Facebook",
            url: "https://www.facebook.com/profile.php?id=61580725997099",
            icon: <FaFacebookF />
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/dlcmabk/",
            icon: <FaInstagram />
        },
        {
            name: "YouTube",
            url: "https://www.youtube.com/@DCLMABK",
            icon: <FaYoutube />
        }
    ];

    // Close mobile menu
    const closeMenu = () => {
        setIsOpen(false);
    };

    // Toggle mobile menu
    const toggleMenu = () => {
        setIsOpen((previousState) => !previousState);
    };

    // Close menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    // Close menu when Escape key is pressed
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Prevent background scrolling while mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <>
            {/* TOP INFORMATION BAR */}
            <div className="dlcf-topbar">
                <div className="dlcf-topbar-inner">

                    <p className="dlcf-topbar-message">
                        <span className="topbar-dot"></span>
                        Welcome to Deeper Life Corpers Fellowship, Ogun State Central
                    </p>

                    <div className="dlcf-topbar-socials">
                        {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.name}
                                title={social.name}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                </div>
            </div>

            {/* MAIN NAVIGATION HEADER */}
            <header className="dlcf-header">
                <nav className="dlcf-navbar">

                    {/* LOGO AND BRANDING */}
                    <Link
                        to="/"
                        className="dlcf-brand"
                        onClick={closeMenu}
                        aria-label="DLCF Home"
                    >
                        <div className="dlcf-logo-group">

                            <img
                                src={Logo}
                                alt="Deeper Life logo"
                                className="dlcf-logo"
                            />

                            <span className="dlcf-logo-divider"></span>

                            <img
                                src={DlcFLogo}
                                alt="DLCF Ogun Central logo"
                                className="dlcf-logo"
                            />

                        </div>

                        <span className="dlcf-brand-text">
                            <strong>DLCF</strong>

                            <small>
                                Deeper Life Corpers Fellowship
                                Ogun State Central
                            </small>
                        </span>
                    </Link>

                    {/* MOBILE MENU TOGGLE */}
                    <button
                        type="button"
                        className="dlcf-menu-toggle"
                        onClick={toggleMenu}
                        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isOpen}
                        aria-controls="dlcf-navigation"
                    >
                        {isOpen ? <FaTimes /> : <FaBars />}
                    </button>

                    {/* NAVIGATION CONTENT */}
                    <div
                        id="dlcf-navigation"
                        className={`dlcf-nav-content ${isOpen ? "is-open" : ""}`}
                    >

                        {/* NAVIGATION LINKS */}
                        <ul className="dlcf-nav-links">
                            {navItems.map((item) => (
                                <li key={item.name}>
                                    <NavLink
                                        to={item.path}
                                        end={item.path === "/"}
                                        className={({ isActive }) =>
                                            `dlcf-nav-link ${isActive ? "active" : ""}`
                                        }
                                        onClick={closeMenu}
                                    >
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        {/* JOIN US BUTTON */}
                        <Link
                            to="/form"
                            className="dlcf-join-button"
                            onClick={closeMenu}
                        >
                            Join Us
                            <FaArrowRight />
                        </Link>

                        {/* ADMIN LOGIN BUTTON */}
                        <Link
                            to="/admin/login"
                            className="dlcf-admin-login"
                            onClick={closeMenu}
                        >
                            <FaLock />
                            Admin Login
                        </Link>

                        {/* MOBILE SOCIAL MEDIA LINKS */}
                        <div className="dlcf-mobile-socials">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    title={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>

                    </div>

                </nav>
            </header>

            {/* MOBILE MENU BACKDROP */}
            {isOpen && (
                <button
                    type="button"
                    className="dlcf-menu-backdrop"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                />
            )}
        </>
    );
};

export default Navbar;
