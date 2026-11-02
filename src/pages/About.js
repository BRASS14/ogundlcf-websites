
import React from "react";
import { Link } from "react-router-dom";
import {
  FaBible,
  FaPrayingHands,
  FaUsers,
  FaHandsHelping,
  FaArrowRight,
  FaHeart,
  FaBullseye,
  FaEye,
} from "react-icons/fa";

import "./About.css";
import banner from "../assets/banner.png";

const fellowshipValues = [
  {
    icon: <FaBible />,
    title: "God's Word",
    text: "We uphold the Scriptures as our foundation for faith, godly living, and spiritual growth.",
    color: "blue",
  },
  {
    icon: <FaPrayingHands />,
    title: "Prayer & Worship",
    text: "We cultivate a life of prayer, heartfelt worship, and a growing relationship with God.",
    color: "gold",
  },
  {
    icon: <FaUsers />,
    title: "Christian Fellowship",
    text: "We build meaningful relationships that encourage spiritual maturity, unity, and accountability.",
    color: "teal",
  },
  {
    icon: <FaHandsHelping />,
    title: "Service & Outreach",
    text: "We share the love of Christ and serve our communities with compassion and integrity.",
    color: "purple",
  },
];

const About = () => {
  return (
    <main className="about-page">

      {/* Hero Banner */}
      <section
        className="about-hero"
        style={{ backgroundImage: `url(${banner})` }}
      >
        <div className="about-hero-overlay" />

        <div className="about-hero-content">
          <span className="about-eyebrow">
            Welcome to DLCF Ogun Central
          </span>

          <h1>
            Growing in Grace,
            <span> Standing in Truth.</span>
          </h1>

          <p>
            Building lives through the Word of God and raising
            Christ-centred Corpers for purposeful service.
          </p>

          <div className="about-hero-actions">
            <Link to="/contact" className="about-button about-button-gold">
              Connect With Us <FaArrowRight />
            </Link>

            <Link to="/events" className="about-button about-button-outline">
              Explore Our Events
            </Link>
          </div>
        </div>

        <div className="about-hero-bottom">
          <span>Faith</span>
          <span />
          <span>Fellowship</span>
          <span />
          <span>Service</span>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-intro section-padding">
        <div className="container">
          <div className="about-intro-grid">

            <div className="about-intro-visual">
              <div className="about-visual-card">
                <div className="about-visual-icon">
                  <FaHeart />
                </div>

                <span className="about-visual-label">
                  Our Fellowship
                </span>

                <h3>
                  One Faith.
                  <br />
                  One Family.
                  <br />
                  One Purpose.
                </h3>

                <div className="about-visual-line" />

                <p>
                  United in Christ, growing together, and serving
                  with purpose.
                </p>
              </div>

              <div className="about-visual-decoration about-decoration-gold" />
              <div className="about-visual-decoration about-decoration-teal" />
            </div>

            <div className="about-intro-text">
              <span className="about-section-label">Who We Are</span>

              <h2>
                A Fellowship That
                <span> Builds Lives</span>
              </h2>

              <p>
                Deeper Life Corpers Fellowship (DLCF) Ogun Central
                is a Christian fellowship dedicated to nurturing
                young graduates serving through the National Youth
                Service Corps (NYSC).
              </p>

              <p>
                We provide opportunities for worship, Bible study,
                prayer, discipleship, and evangelism. Through these
                activities, we encourage Corpers to develop a deeper
                relationship with God and live out their Christian
                faith during their service year and beyond.
              </p>

              <p>
                Our desire is to see every member grow in spiritual
                maturity, demonstrate Christlike character, and make
                a positive difference wherever God places them.
              </p>

              <Link to="/team" className="about-text-link">
                Meet Our Team <FaArrowRight />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="about-purpose section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">Our Purpose</span>
            <h2>What Guides Our Fellowship</h2>
            <p>
              Grounded in God's Word and committed to helping
              believers grow in Christ.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6">
              <article className="about-purpose-card about-mission">
                <div className="about-purpose-icon">
                  <FaBullseye />
                </div>

                <span className="about-card-tag">Our Mission</span>

                <h3>Building Christ-Centred Lives</h3>

                <p>
                  To nurture Corpers through sound biblical teaching,
                  prayer, fellowship, discipleship, and evangelism,
                  equipping them to live faithfully and serve
                  effectively.
                </p>
              </article>
            </div>

            <div className="col-md-6">
              <article className="about-purpose-card about-vision">
                <div className="about-purpose-icon">
                  <FaEye />
                </div>

                <span className="about-card-tag">Our Vision</span>

                <h3>Raising a Generation of Faithful Believers</h3>

                <p>
                  To see spiritually mature believers who uphold
                  biblical truth, reflect the character of Christ,
                  and positively influence their workplaces,
                  communities, and the wider society.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="about-values section-padding">
        <div className="container">
          <div className="about-section-heading">
            <span className="about-section-label">What We Stand For</span>
            <h2>Our Core Values</h2>
            <p>
              The principles that shape our fellowship, service,
              and walk with God.
            </p>
          </div>

          <div className="row g-4">
            {fellowshipValues.map((value) => (
              <div className="col-sm-6 col-lg-3" key={value.title}>
                <article className={`about-value-card value-${value.color}`}>
                  <div className="about-value-icon">
                    {value.icon}
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.text}</p>

                  <span className="about-value-accent" />
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="about-cta">
        <div className="container">
          <div className="about-cta-inner">
            <div>
              <span className="about-cta-eyebrow">
                You Are Welcome Here
              </span>

              <h2>
                Grow in Faith.
                <span> Serve With Purpose.</span>
              </h2>

              <p>
                Be part of a fellowship committed to God's Word,
                spiritual growth, and meaningful Christian service.
              </p>
            </div>

            <div className="about-cta-actions">
              <Link to="/contact" className="about-button about-button-gold">
                Get in Touch <FaArrowRight />
              </Link>

              <Link to="/events" className="about-cta-secondary">
                Discover Our Activities
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default About;
