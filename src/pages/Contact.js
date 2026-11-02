
import React, { useState } from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaPaperPlane,
  FaClock,
  FaArrowRight,
} from "react-icons/fa";

import "./Contact.css";

const CONTACT_EMAIL = "dlcfcorpersoguncentral@gmail.com";
const CONTACT_PHONE = "+2348033180125";
const CONTACT_ADDRESS =
  "Deeper Life Campground, Beside Sam Ewang, Leme, Abeokuta, Ogun State, Nigeria";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const mailtoUrl =
      `mailto:${CONTACT_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email application should open with your message prepared. Please send it from there."
    );

    window.location.href = mailtoUrl;
  };

  return (
    <main className="dlcf-contact-page">

      {/* Hero section */}
      <section className="contact-hero">
        <div className="contact-hero-decoration contact-decoration-one" />
        <div className="contact-hero-decoration contact-decoration-two" />

        <div className="container contact-hero-content">
          <span className="contact-eyebrow">
            <span className="contact-eyebrow-dot" />
            We Are Here for You
          </span>

          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>

          <p>
            Have a question, need prayer, or want to connect with
            Deeper Life Corpers Fellowship Ogun Central? We would
            love to hear from you.
          </p>

          <a href="#contact-details" className="contact-hero-link">
            Explore Contact Options <FaArrowRight />
          </a>
        </div>

        <div className="contact-hero-bottom">
          Faith <span /> Fellowship <span /> Community
        </div>
      </section>

      {/* Main contact area */}
      <section className="contact-main section-padding">
        <div className="container">

          <div className="contact-section-heading">
            <span className="contact-section-label">
              Get in Touch
            </span>

            <h2>How Can We Help You?</h2>

            <p>
              Send us a message or use any of our contact channels.
              We look forward to connecting with you.
            </p>
          </div>

          <div className="row g-4 align-items-stretch">

            {/* Contact form */}
            <div className="col-lg-7">
              <div className="contact-form-card">
                <div className="contact-card-heading">
                  <div className="contact-heading-icon">
                    <FaPaperPlane />
                  </div>

                  <div>
                    <h3>Send Us a Message</h3>
                    <p>Fill in the details below.</p>
                  </div>
                </div>

                <form
                  className="dlcf-contact-form"
                  onSubmit={handleSubmit}
                >
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="contact-name">
                        Your Name <span>*</span>
                      </label>

                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        maxLength={100}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="contact-email">
                        Email Address <span>*</span>
                      </label>

                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        maxLength={254}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="contact-subject">
                        Subject <span>*</span>
                      </label>

                      <input
                        type="text"
                        id="contact-subject"
                        name="subject"
                        placeholder="What would you like to discuss?"
                        maxLength={150}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="contact-message">
                        Your Message <span>*</span>
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={6}
                        placeholder="Write your message here..."
                        maxLength={5000}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <button
                        type="submit"
                        className="contact-submit-button"
                      >
                        Prepare Email <FaPaperPlane />
                      </button>

                      <p className="contact-form-note">
                        This form opens your email application.
                        Your message is not sent automatically.
                      </p>

                      {status && (
                        <p
                          className="contact-status"
                          role="status"
                        >
                          {status}
                        </p>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Contact details */}
            <div className="col-lg-5" id="contact-details">
              <div className="contact-details-panel">
                <span className="contact-details-label">
                  Contact Information
                </span>

                <h3>We'd Love to Hear From You</h3>

                <p className="contact-details-intro">
                  Whether you have a question, a testimony, or
                  need fellowship information, please reach out.
                </p>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-detail-item"
                >
                  <span className="contact-detail-icon email-icon">
                    <FaEnvelope />
                  </span>

                  <span className="contact-detail-copy">
                    <small>Email Us</small>
                    <strong>{CONTACT_EMAIL}</strong>
                  </span>
                </a>

                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="contact-detail-item"
                >
                  <span className="contact-detail-icon phone-icon">
                    <FaPhoneAlt />
                  </span>

                  <span className="contact-detail-copy">
                    <small>Call Us</small>
                    <strong>+234 803 318 0125</strong>
                  </span>
                </a>

                <div className="contact-detail-item contact-address-item">
                  <span className="contact-detail-icon address-icon">
                    <FaMapMarkerAlt />
                  </span>

                  <span className="contact-detail-copy">
                    <small>Visit Us</small>
                    <strong>{CONTACT_ADDRESS}</strong>
                  </span>
                </div>

                <div className="contact-details-divider" />

                <div className="contact-availability">
                  <span className="contact-availability-icon">
                    <FaClock />
                  </span>

                  <div>
                    <strong>We're Happy to Connect</strong>
                    <p>
                      Reach out by email or phone for fellowship
                      information and enquiries.
                    </p>
                  </div>
                </div>

                <a
                  href="https://wa.me/2348033180125"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-whatsapp-button"
                >
                  <FaWhatsapp />
                  Connect on WhatsApp
                  <FaArrowRight />
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Location section */}
      <section className="contact-location">
        <div className="container">
          <div className="contact-location-heading">
            <div>
              <span className="contact-section-label">
                Find Us
              </span>

              <h2>Our Fellowship Location</h2>

              <p>{CONTACT_ADDRESS}</p>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Deeper+Life+Campground+Beside+Sam+Ewang+Leme+Abeokuta+Ogun+State+Nigeria"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-button"
            >
              Open in Google Maps <FaArrowRight />
            </a>
          </div>

          <div className="contact-map-container">
            <iframe
              title="Map showing the search area for DLCF Ogun Central"
              src="https://maps.google.com/maps?q=Deeper%20Life%20Campground%2C%20Leme%2C%20Abeokuta%2C%20Ogun%20State%2C%20Nigeria&t=&z=14&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <p className="contact-map-note">
            Please confirm the exact campground pin and directions
            on Google Maps before travelling.
          </p>
        </div>
      </section>

    </main>
  );
};

export default Contact;
