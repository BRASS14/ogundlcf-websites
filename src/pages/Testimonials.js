
import React from "react";
import {
  FaQuoteLeft,
  FaStar,
  FaHeart,
  FaArrowRight,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Grace A.",
    role: "Student, University of Lagos",
    story:
      "Joining DLCF has transformed my spiritual life. I found a family that prays together, studies God's Word, and supports one another in faith.",
    accent: "gold",
  },
  {
    name: "Michael O.",
    role: "Corper, Ogun State",
    story:
      "Through Bible study, prayer, and fellowship, I have grown closer to God and gained a stronger sense of purpose in my Christian journey.",
    accent: "teal",
  },
  {
    name: "Sarah K.",
    role: "Graduate, FUTA",
    story:
      "The sermons and teachings have encouraged me through difficult seasons and helped me remain steadfast in my walk with God.",
    accent: "blue",
  },
];

const Testimonials = () => {
  return (
    <main className="testimonials-page">
      {/* Hero Section */}
      <section className="testimonials-hero">
        <div className="testimonials-hero-overlay" />

        <div className="container testimonials-hero-content">
          <span className="testimonials-eyebrow">
            <FaHeart /> Stories of Grace
          </span>

          <h1>
            Lives Changed.
            <br />
            <span>Faith Strengthened.</span>
          </h1>

          <p>
            Discover how fellowship, prayer, and the Word of God continue to
            encourage lives and strengthen our walk with Christ.
          </p>

          <Link to="/contact" className="testimonials-hero-btn">
            Connect With Us <FaArrowRight />
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-heading">
            <span className="testimonials-section-label">
              <FaUsers /> Fellowship Experiences
            </span>

            <h2>Stories That Inspire</h2>

            <p className="testimonials-subtitle">
              Every testimony reminds us of the importance of faith,
              encouragement, and growing together in Christ.
            </p>
          </div>

          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article
                className={`testimonial-card testimonial-${testimonial.accent}`}
                key={testimonial.name}
              >
                <div className="testimonial-card-top">
                  <div className="testimonial-quote-icon">
                    <FaQuoteLeft />
                  </div>

                  <div className="testimonial-stars" aria-label="Testimonial">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} />
                    ))}
                  </div>
                </div>

                <p className="testimonial-story">
                  “{testimonial.story}”
                </p>

                <div className="testimonial-divider" />

                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div>
                    <h3 className="testimonial-name">
                      {testimonial.name}
                    </h3>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fellowship Message */}
      <section className="testimonials-message-section">
        <div className="container">
          <div className="testimonials-message">
            <div className="testimonials-message-icon">
              <FaHeart />
            </div>

            <div className="testimonials-message-content">
              <span>Growing Together in Christ</span>
              <h2>There Is a Place for You in Our Fellowship</h2>
              <p>
                Whether you are a serving corps member, a graduate, or someone
                seeking spiritual growth, we welcome you to fellowship with us
                as we learn, pray, serve, and grow together.
              </p>

              <Link to="/contact" className="testimonials-cta-btn">
                Get in Touch <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Testimonials;
