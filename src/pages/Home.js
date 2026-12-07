
import React from "react";
import { Link } from "react-router-dom";

import {
  FaBookOpen,
  FaVideo,
  FaComments,
  FaCalendarAlt,
  FaImages,
  FaArrowRight,
  FaPrayingHands,
  FaUsers,
  FaHeart,
  FaChurch,
} from "react-icons/fa";

import "./Home.css";
import HeroImage from "../assets/home.png";

const highlights = [
  {
    title: "Sermons",
    description:
      "Grow in grace through messages rooted in the Word of God and sound biblical teaching.",
    icon: <FaBookOpen />,
    link: "/sermons",
    action: "Explore Sermons",
    color: "blue",
  },
  {
    title: "Livestream",
    description:
      "Stay connected with fellowship services and spiritual programmes wherever you are.",
    icon: <FaVideo />,
    link: "/livestream",
    action: "Watch Live",
    color: "teal",
  },
  {
    title: "Testimonials",
    description:
      "Read inspiring testimonies of God's faithfulness and the impact of fellowship.",
    icon: <FaComments />,
    link: "/testimonials",
    action: "Read Stories",
    color: "gold",
  },
  {
    title: "Events & Programmes",
    description:
      "Discover fellowship gatherings, spiritual programmes and opportunities to participate.",
    icon: <FaCalendarAlt />,
    link: "/events",
    action: "View Events",
    color: "teal",
  },
  {
    title: "Gallery",
    description:
      "Explore memorable moments, shared experiences and highlights from our fellowship activities.",
    icon: <FaImages />,
    link: "/gallery",
    action: "Explore Gallery",
    color: "blue",
  },
];

const Home = () => {
  return (
    <main className="dlcf-home">

      {/* HERO SECTION */}
      <section className="home-hero">
        <img
          src={HeroImage}
          alt="Deeper Life Corpers Fellowship Ogun State Central fellowship activities"
          className="home-hero-image"
          fetchPriority="high"
        />

        <div className="home-hero-overlay" />

        <div className="container home-hero-content">

          <span className="home-eyebrow">
            <FaChurch aria-hidden="true" />
            DLCF OGUN STATE CENTRAL
          </span>

          <h1>
            Building Lives Through
            <span> the Word of God</span>
          </h1>

          <p>
            Welcome to Deeper Life Corpers Fellowship, Ogun State
            Central — a Christ-centred community committed to
            spiritual growth, godly living, meaningful relationships
            and purposeful service during and beyond NYSC.
          </p>

          <div className="home-hero-actions">
            <Link to="/about" className="home-btn home-btn-gold">
              Discover Our Fellowship
              <FaArrowRight aria-hidden="true" />
            </Link>

            <Link to="/form" className="home-btn home-btn-outline">
              Join Our Fellowship
              <FaUsers aria-hidden="true" />
            </Link>
          </div>

          <div className="home-hero-note">
            <FaPrayingHands aria-hidden="true" />
            Growing in faith. Serving with love. Living for Christ.
          </div>

        </div>
      </section>

      {/* WELCOME AND MISSION */}
      <section className="home-welcome-section">
        <div className="container home-welcome-grid">

          <div className="home-welcome-heading">
            <span className="home-section-label">
              WELCOME TO OUR FELLOWSHIP
            </span>

            <h2>
              A Community Built on Faith and Godly Fellowship
            </h2>

            <div className="home-heading-line" />
          </div>

          <div className="home-welcome-copy">
            <p>
              We are a community of serving corps members united
              by our love for God and commitment to His Word.
              Through fellowship, prayer, Bible study and mutual
              encouragement, we inspire one another to grow
              spiritually and develop Christlike character.
            </p>

            <p>
              Our desire is to see every member finish the service
              year stronger in faith, equipped for purposeful living
              and ready to serve God faithfully in every area of life.
            </p>

            <Link to="/about" className="home-text-link">
              Learn More About Us
              <FaArrowRight aria-hidden="true" />
            </Link>
          </div>

        </div>
      </section>

      {/* FELLOWSHIP HIGHLIGHTS */}
      <section className="home-highlights-section">
        <div className="container">

          <div className="home-section-heading">
            <span className="home-section-label">
              EXPLORE DLCF
            </span>

            <h2>Connect, Grow and Serve</h2>

            <p>
              Find biblical resources, fellowship activities
              and opportunities to remain connected with
              our community.
            </p>

            <div className="home-heading-line" />
          </div>

          <div className="home-highlight-grid">
            {highlights.map((item) => (
              <article
                className={`home-highlight-card highlight-${item.color}`}
                key={item.title}
              >
                <div
                  className="home-highlight-icon"
                  aria-hidden="true"
                >
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <Link
                  to={item.link}
                  className="home-card-link"
                >
                  {item.action}
                  <FaArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* FELLOWSHIP VALUES */}
      <section className="home-values-section">
        <div className="container home-values-content">

          <div className="home-values-icon">
            <FaHeart aria-hidden="true" />
          </div>

          <span className="home-section-label">
            OUR COMMITMENT
          </span>

          <h2>
            Faith That Shapes Our Lives and Service
          </h2>

          <p>
            We seek to raise corps members who love God
            wholeheartedly, live according to His Word,
            serve others with humility and reflect Christ
            in their communities.
          </p>

          <Link to="/form" className="home-btn home-btn-gold">
            Become Part of the Fellowship
            <FaArrowRight aria-hidden="true" />
          </Link>

        </div>
      </section>

    </main>
  );
};

export default Home;
