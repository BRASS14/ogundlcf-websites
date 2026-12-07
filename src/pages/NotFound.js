
import React from "react";
import { Link } from "react-router-dom";
import {
  FaCompass,
  FaHome,
  FaArrowLeft,
  FaBookOpen,
} from "react-icons/fa";
import "./NotFound.css";

const NotFound = () => {
  return (
    <main className="dlcf-notfound-page">
      <section
        className="notfound-content"
        aria-labelledby="notfound-heading"
      >
        {/* Illustration */}
        <div className="notfound-icon" aria-hidden="true">
          <FaCompass />
        </div>

        {/* Error Code */}
        <div className="notfound-number" aria-label="Error 404">
          4<span>0</span>4
        </div>

        <span className="notfound-eyebrow">
          PAGE NOT FOUND
        </span>

        {/* Main Message */}
        <h1 id="notfound-heading">
          Looks Like You've Lost Your Way
        </h1>

        <p>
          The page you are looking for may have been moved,
          removed, or may never have existed. Don't worry —
          let's help you find your way back to the right place.
        </p>

        {/* Navigation Actions */}
        <div className="notfound-actions">
          <Link to="/" className="notfound-home-btn">
            <FaHome aria-hidden="true" />
            Back to Home
          </Link>

          <Link to="/about" className="notfound-about-btn">
            <FaBookOpen aria-hidden="true" />
            Explore Our Fellowship
          </Link>
        </div>

        {/* Footer */}
        <div className="notfound-bottom">
          <FaArrowLeft aria-hidden="true" />

          <span>
            Deeper Life Corpers Fellowship — Ogun State Central
          </span>
        </div>
      </section>
    </main>
  );
};

export default NotFound;
