
import React from "react";
import {
  FaUsers,
  FaArrowRight,
  FaHandsHelping,
  FaUserTie,
} from "react-icons/fa";
import { Link } from "react-router-dom";

import CurrentCoordinators from "../components/CurrentCoordinators";
import CoordinatorHistory from "../components/CoordinatorHistory";
import excos from "../data/excos";

import "./Team.css";

// =========================================
// FELLOWSHIP LEADERSHIP PHOTOGRAPH
// =========================================

import KuyinuImg from "../assets/kuyinu.png";
import AdejuyigbeImg from "../assets/adejuyigbe.png";
import EgunjobiImg from "../assets/egunjobi.png";
import KumuyiImg from "../assets/kumuyi.png";

// =========================================
// FELLOWSHIP LEADERSHIP
// =========================================

const teamMembers = [
  {
    id: 1,
    name: "Pastor WF Kumuyi",
    role: "General Superintendent, Deeper Life Bible Church",
    img: KumuyiImg,
    description:
      "Providing spiritual leadership, direction, and guidance to support the growth and unity of the fellowship.",
    accent: "teal",
  },
  {
    id: 2,
    name: "Pastor Egunjobi Raymond",
    role: "Ogun State Central State Overseer",
    img: EgunjobiImg,
    description:
      "Providing spiritual leadership, direction, and guidance to support the growth and unity of the fellowship.",
    accent: "teal",
  },
  {
    id: 3,
    name: "Pastor Chris Adejuyigbe",
    role: "Ogun State Central Campus and Corpers Coordinator",
    img: AdejuyigbeImg,
    description:
      "Providing spiritual leadership, direction, and guidance to support the growth and unity of the fellowship.",
    accent: "teal",
  },
  {
    id: 4,
    name: "Pastor Kuyinu Mofolorunso",
    role: "Ogun State Central Corpers Coordinator",
    img: KuyinuImg,
    description:
      "Providing spiritual leadership, direction, and guidance to support the growth and unity of the fellowship.",
    accent: "teal",
  },
];

// =========================================
// TEAM PAGE COMPONENT
// =========================================

const Team = () => {
  // Display only the 2026 executive team.
  const currentExcos = excos.filter(
    (exco) => Number(exco.year) === 2026
  );

  // Fallback for missing executive photographs.
  const handleExcoImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = "/images/default-profile.png";
  };

  return (
    <main className="dlcf-team-page">

      {/* =====================================
          HERO SECTION
      ====================================== */}

      <section className="team-hero">
        <div className="team-hero-overlay">
          <div className="container">
            <div className="team-hero-content">

              <span className="team-eyebrow">
                <FaUsers />
                OUR LEADERSHIP
              </span>

              <h1>
                Meet Our <span>Fellowship Leaders</span>
              </h1>

              <p>
                Dedicated servants of God committed to spiritual growth,
                godly leadership, fellowship, and the advancement of
                God's kingdom across Ogun State Central.
              </p>

              <a href="#leadership-team" className="team-hero-btn">
                Meet Our Leaders
                <FaArrowRight />
              </a>

            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          FELLOWSHIP LEADERSHIP SECTION
      ====================================== */}

      <section
        className="team-leadership-section"
        id="leadership-team"
      >
        <div className="container">

          <div className="team-section-heading">

            <span className="team-section-label">
              <FaUserTie />
              OUR LEADERSHIP
            </span>

            <h2>
              Spiritual <span>Leadership</span>
            </h2>

            <p>
              We are grateful for the leadership and guidance of
              those committed to nurturing a vibrant and spiritually
              grounded fellowship.
            </p>

          </div>

          <div className="team-leadership-grid">

            {teamMembers.map((member) => (
              <article
                className={`team-leader-card team-${member.accent}`}
                key={member.id}
              >

                <div className="team-leader-image-wrap">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="team-leader-img"
                    loading="lazy"
                  />

                  <span className="team-leader-image-overlay"></span>
                </div>

                <div className="team-leader-info">

                  <span className="team-leader-label">
                    FELLOWSHIP LEADERSHIP
                  </span>

                  <h3>{member.name}</h3>

                  <h4>{member.role}</h4>

                  <p>{member.description}</p>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          CURRENT FELLOWSHIP COORDINATORS
      ====================================== */}

      <CurrentCoordinators />

      {/* =====================================
          PAST FELLOWSHIP COORDINATORS
      ====================================== */}

      <CoordinatorHistory />

      {/* =====================================
          2026 EXECUTIVES SECTION
      ====================================== */}

      <section
        className="team-excos-section"
        id="our-excos"
      >
        <div className="container">

          <div className="team-section-heading">

            <span className="team-section-label">
              <FaUsers />
              OUR EXECUTIVES
            </span>

            <h2>
              Meet Our <span>2026 Excos</span>
            </h2>

            <p>
              Meet the dedicated members of the 2026 executive team,
              serving in different capacities to strengthen the
              fellowship and promote its vision.
            </p>

          </div>

          <div className="team-excos-grid">

            {currentExcos.map((exco) => (
              <article
                className="team-exco-card"
                key={exco.id}
              >

                <div className="team-exco-image-wrap">

                  <img
                    src={exco.image}
                    alt={exco.name}
                    className="team-exco-img"
                    loading="lazy"
                    onError={handleExcoImageError}
                  />

                  <div className="team-exco-image-overlay">
                    <FaUserTie className="team-exco-icon" />
                  </div>

                </div>

                <div className="team-exco-info">

                  <span className="team-exco-label">
                    2026 EXECUTIVE
                  </span>

                  <h3>{exco.name}</h3>

                  <p>{exco.position}</p>

                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* =====================================
          FELLOWSHIP VALUES SECTION
      ====================================== */}

      <section className="team-values-section">
        <div className="container">

          <div className="team-values-content">

            <div className="team-values-icon">
              <FaHandsHelping />
            </div>

            <span className="team-section-label">
              SERVING TOGETHER
            </span>

            <h2>
              United in <span>Purpose and Service</span>
            </h2>

            <p>
              Our strength lies in Christ, our unity in love, and
              our commitment to serving one another. Every
              responsibility presents an opportunity to serve
              God and His people faithfully.
            </p>

            <blockquote>
              "By love serve one another."
              <cite>Galatians 5:13</cite>
            </blockquote>

            <Link
              to="/contact"
              className="team-contact-btn"
            >
              Contact the Fellowship
              <FaArrowRight />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Team;
