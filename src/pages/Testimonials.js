
import React, { useEffect, useState } from "react";
import {
  FaQuoteLeft,
  FaStar,
  FaHeart,
  FaArrowRight,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./Testimonials.css";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api
      .get("/api/testimonies")
      .then(({ data }) => {
        if (active) {
          setTestimonials(data.testimonies || []);
        }
      })
      .catch((err) => {
        console.error("Unable to load testimonies:", err);

        if (active) {
          setError("Unable to load testimonies. Please try again later.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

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

          {loading ? (
            <p className="testimonials-status">
              Loading testimonies...
            </p>
          ) : error ? (
            <p className="testimonials-status" role="alert">
              {error}
            </p>
          ) : testimonials.length === 0 ? (
            <p className="testimonials-status">
              No testimonies have been published yet.
            </p>
          ) : (
            <div className="testimonial-grid">
              {testimonials.map((testimonial, index) => {
                const accents = ["gold", "teal", "blue"];
                const accent = accents[index % accents.length];

                return (
                  <article
                    className={`testimonial-card testimonial-${accent}`}
                    key={testimonial.id}
                  >
                    <div className="testimonial-card-top">
                      <div className="testimonial-quote-icon">
                        <FaQuoteLeft />
                      </div>

                      <div
                        className="testimonial-stars"
                        aria-label="Testimony"
                      >
                        {[1, 2, 3, 4, 5].map((star) => (
                          <FaStar key={star} />
                        ))}
                      </div>
                    </div>

                    {testimonial.picture_url && (
                      <img
                        src={testimonial.picture_url}
                        alt={testimonial.full_name || "Testimony"}
                        className="testimonial-picture"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    )}

                    <p className="testimonial-story">
                      “{testimonial.description}”
                    </p>

                    <div className="testimonial-divider" />

                    <div className="testimonial-author">
                      <div
                        className="testimonial-avatar"
                        aria-hidden="true"
                      >
                        {(testimonial.full_name || "D")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3 className="testimonial-name">
                          {testimonial.full_name}
                        </h3>

                        <p className="testimonial-role">
                          {testimonial.event_place}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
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
