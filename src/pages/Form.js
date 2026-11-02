

import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhoneAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaChurch,
  FaPaperPlane,
  FaInfoCircle,
} from "react-icons/fa";
import "./Form.css";

const initialFormData = {
  name: "",
  email: "",
  phone: "",
  gender: "",
  dob: "",
  ppa: "",
  localGov: "",
  stateOfOrigin: "",
  denomination: "",
  course: "",
  address: "",
  message: "",
};

const Form = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [id]: value,
    }));

    if (status) setStatus("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Connect a backend or form service here to securely
    // transmit and store member information.
    setStatus(
      "This form is not connected to a submission service yet. Your information has not been sent or saved."
    );
  };

  return (
    <main className="dlcf-member-page">
      <section className="member-hero">
        <div className="container member-hero-content">
          <span className="member-eyebrow">DLCF OGUN CENTRAL</span>
          <h1>Member Information Form</h1>
          <p>
            We are glad to have you as part of our fellowship. Kindly provide
            your details to help us stay connected and serve you better.
          </p>
        </div>
      </section>

      <section className="container member-form-section">
        <div className="member-form-layout">
          <aside className="member-welcome-panel">
            <div className="member-welcome-icon">
              <FaUser aria-hidden="true" />
            </div>

            <h2>Let's Get to Know You</h2>
            <p>
              Your details help us maintain fellowship records and communicate
              relevant information about our activities.
            </p>

            <div className="member-info-item">
              <FaChurch aria-hidden="true" />
              <div>
                <strong>Fellowship</strong>
                <span>Deeper Life Corpers Fellowship</span>
              </div>
            </div>

            <div className="member-info-item">
              <FaMapMarkerAlt aria-hidden="true" />
              <div>
                <strong>District</strong>
                <span>Ogun Central</span>
              </div>
            </div>

            <div className="member-info-item">
              <FaGraduationCap aria-hidden="true" />
              <div>
                <strong>Our Purpose</strong>
                <span>Growing together in faith and service</span>
              </div>
            </div>

            <div className="member-verse">
              <span>“</span>
              <p>
                And let us consider one another to provoke unto love and to
                good works.
              </p>
              <strong>Hebrews 10:24</strong>
            </div>
          </aside>

          <div className="member-form-card">
            <div className="member-form-heading">
              <span>MEMBER REGISTRATION</span>
              <h2>Your Information</h2>
              <p>Fields marked with * are required.</p>
            </div>

            <form className="member-form" onSubmit={handleSubmit}>
              <div className="member-form-grid">
                <div className="member-field">
                  <label htmlFor="name">Full Name *</label>
                  <div className="member-input-wrap">
                    <FaUser aria-hidden="true" />
                    <input
                      type="text"
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      autoComplete="name"
                      required
                    />
                  </div>
                </div>

                <div className="member-field">
                  <label htmlFor="dob">Date of Birth *</label>
                  <div className="member-input-wrap">
                    <FaCalendarAlt aria-hidden="true" />
                    <input
                      type="date"
                      id="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="member-field">
                  <label htmlFor="email">Email Address *</label>
                  <div className="member-input-wrap">
                    <FaEnvelope aria-hidden="true" />
                    <input
                      type="email"
                      id="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="member-field">
                  <label htmlFor="phone">Phone Number *</label>
                  <div className="member-input-wrap">
                    <FaPhoneAlt aria-hidden="true" />
                    <input
                      type="tel"
                      id="phone"
                      placeholder="e.g. 08012345678"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel"
                      required
                    />
                  </div>
                </div>

                <div className="member-field">
                  <label htmlFor="gender">Gender *</label>
                  <select
                    id="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="member-field">
                  <label htmlFor="denomination">Denomination</label>
                  <div className="member-input-wrap">
                    <FaChurch aria-hidden="true" />
                    <input
                      type="text"
                      id="denomination"
                      placeholder="Enter your denomination"
                      value={formData.denomination}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="member-field member-field-full">
                  <label htmlFor="ppa">
                    Place of Primary Assignment (PPA) *
                  </label>
                  <div className="member-input-wrap">
                    <FaMapMarkerAlt aria-hidden="true" />
                    <input
                      type="text"
                      id="ppa"
                      placeholder="Enter your PPA"
                      value={formData.ppa}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="member-field">
                  <label htmlFor="localGov">
                    Local Government Area Deployed To *
                  </label>
                  <input
                    type="text"
                    id="localGov"
                    placeholder="Enter your LGA"
                    value={formData.localGov}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="member-field">
                  <label htmlFor="stateOfOrigin">State of Origin *</label>
                  <input
                    type="text"
                    id="stateOfOrigin"
                    placeholder="Enter your state"
                    value={formData.stateOfOrigin}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="member-field member-field-full">
                  <label htmlFor="course">Course of Study *</label>
                  <div className="member-input-wrap">
                    <FaGraduationCap aria-hidden="true" />
                    <input
                      type="text"
                      id="course"
                      placeholder="Enter your course of study"
                      value={formData.course}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="member-field member-field-full">
                  <label htmlFor="address">Residential Address</label>
                  <div className="member-input-wrap">
                    <FaMapMarkerAlt aria-hidden="true" />
                    <input
                      type="text"
                      id="address"
                      placeholder="Enter your residential address"
                      value={formData.address}
                      onChange={handleChange}
                      autoComplete="street-address"
                    />
                  </div>
                </div>

                <div className="member-field member-field-full">
                  <label htmlFor="message">Additional Information</label>
                  <textarea
                    id="message"
                    rows="4"
                    placeholder="Anything else you would like us to know?"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="member-privacy-note">
                <FaInfoCircle aria-hidden="true" />
                <p>
                  Please provide accurate information. Your details should be
                  handled confidentially and accessed only by authorized
                  fellowship personnel.
                </p>
              </div>

              {status && (
                <div className="member-form-status" role="status">
                  {status}
                </div>
              )}

              <button type="submit" className="member-submit-btn">
                Submit Information <FaPaperPlane aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Form;
