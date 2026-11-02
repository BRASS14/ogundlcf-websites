
import React from "react";
import { Link } from "react-router-dom";
import {
  FaWhatsapp,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";

import Logo from "../assets/logo.jpg";
import "./Footer.css";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Team", path: "/team" },
  { label: "Sermons", path: "/sermons" },
  { label: "Livestream", path: "/livestream" },
  { label: "Events", path: "/events" },
  { label: "Gallery", path: "/gallery" },
  { label: "Testimonials", path: "/testimonials" },
  { label: "Contact Us", path: "/contact" },
  { label: "Join Us", path: "/form" },
];

const socialLinks = [
  {
    name: "WhatsApp",
    url: "https://wa.me/2348033180125",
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
    url: "https://www.youtube.com/dclm.org",
    Icon: FaYoutube,
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="dlcf-footer">
      {/* Decorative colour strip */}
      <div className="footer-colour-strip">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Main footer */}
      <div className="footer-main">
        <div className="footer-container">
          <div className="footer-top">
            {/* Fellowship branding */}
            <div className="footer-brand">
              <Link
                to="/"
                className="footer-logo-link"
                aria-label="DLCF homepage"
              >
                <img
                  src={Logo}
                  alt="DLCF Logo"
                  className="footer-logo-img"
                />
              </Link>

              <h3 className="footer-brand-title">
                Deeper Life <span>Corpers Fellowship</span>
              </h3>

              <p className="footer-text">
                Building lives through the Word of God, strengthening
                fellowship, and raising Christ-centred believers for
                purposeful service.
              </p>

              <div className="footer-motto">
                <span className="footer-motto-line" />
                <p>Growing in grace. Standing in truth.</p>
              </div>

              <div className="footer-social-icons">
                {socialLinks.map(({ name, url, Icon }) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit DLCF on ${name}`}
                    title={name}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="footer-column">
              <h4 className="footer-heading">Explore</h4>
              <span className="footer-heading-line" />

              <ul className="footer-links">
                {quickLinks.map(({ label, path }) => (
                  <li key={path}>
                    <Link to={path}>
                      <FaArrowRight className="footer-link-arrow" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact information */}
            <div className="footer-column footer-contact">
              <h4 className="footer-heading">Get In Touch</h4>
              <span className="footer-heading-line" />

              <p className="footer-contact-intro">
                We would love to connect with you. Reach out to us
                through any of the channels below.
              </p>

              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <FaEnvelope />
                </span>
                <div>
                  <h5>Email Address</h5>
                  <a href="mailto:info@deeperlifecorpersfellowshipoguncentral.com">
                    info@deeperlifecorpersfellowshipoguncentral.com
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <FaPhoneAlt />
                </span>
                <div>
                  <h5>Phone Number</h5>
                  <a href="tel:+2348033180125">
                    +234 803 318 0125
                  </a>
                </div>
              </div>

              <div className="footer-contact-item">
                <span className="footer-contact-icon">
                  <FaMapMarkerAlt />
                </span>
                <div>
                  <h5>Our Location</h5>
                  <p>
                    Deeper Life Campground, beside Sam Ewang,
                    Leme, Abeokuta, Ogun State, Nigeria.
                  </p>
                </div>
              </div>

              <a
                className="footer-connect-button"
                href="https://wa.me/2348033180125"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect With Us <FaArrowRight />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright section */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>
            &copy; {currentYear} DLCF Websites. All rights reserved.
          </p>

          <p className="footer-bottom-message">
            Made with <FaHeart /> for the work of God.
          </p>

          <Link
            to="/"
            className="footer-back-top"
            aria-label="Return to homepage"
          >
            <FaArrowUp />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
