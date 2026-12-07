import React, { useState } from "react";
import api from "../services/api";
import "./Form.css";

const initialForm = {
  name: "",
  date_of_birth: "",
  email: "",
  phone_number: "",
  gender: "",
  denomination: "",
  batch: "",
  year: new Date().getFullYear().toString(),
  stream: "",
  ppa: "",
  local_government_deployed_to: "",
  state_of_origin: "",
  course_of_study: "",
  residential_address: "",
  additional_information: "",
};

export default function Form() {
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setSuccess("");
    setError("");
    setFieldErrors({});

    try {
      const response = await api.post("/api/registrations", form);
      setSuccess(
        `Registration submitted successfully. Your reference number is ${
          response.data?.registration?.registration_reference || "provided in your confirmation"
        }.`
      );
      setForm(initialForm);
    } catch (err) {
      const errors = err.response?.data?.errors;
      if (errors) {
        const mapped = {};
        Object.entries(errors).forEach(([key, messages]) => {
          mapped[key] = Array.isArray(messages) ? messages[0] : messages;
        });
        setFieldErrors(mapped);
        setError("Please review the highlighted fields.");
      } else {
        setError(
          err.response?.data?.message ||
            "Your registration could not be submitted. Please try again."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const input = (name, label, type = "text", required = true, extra = {}) => (
    <label className="dlcf-form-field" key={name}>
      <span>{label}{required ? " *" : ""}</span>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        required={required}
        maxLength={extra.maxLength || 255}
        min={extra.min}
        max={extra.max}
        placeholder={extra.placeholder || ""}
        aria-invalid={Boolean(fieldErrors[name])}
      />
      {fieldErrors[name] && <small className="dlcf-field-error">{fieldErrors[name]}</small>}
    </label>
  );

  const select = (name, label, options, required = true) => (
    <label className="dlcf-form-field" key={name}>
      <span>{label}{required ? " *" : ""}</span>
      <select
        name={name}
        value={form[name]}
        onChange={handleChange}
        required={required}
        aria-invalid={Boolean(fieldErrors[name])}
      >
        <option value="">Select {label.toLowerCase()}</option>
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
      {fieldErrors[name] && <small className="dlcf-field-error">{fieldErrors[name]}</small>}
    </label>
  );

  return (
    <main className="dlcf-registration-page">
      <section className="dlcf-registration-card">
        <header className="dlcf-registration-heading">
          <p>DLCF OGUN CENTRAL</p>
          <h1>Corps Members Registration</h1>
          <span>Please complete the form below. Fields marked * are required.</span>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <h2>Personal Information</h2>
          <div className="dlcf-form-grid">
            {input("name", "Full name")}
            {input("date_of_birth", "Date of birth", "date", true, { max: new Date().toISOString().slice(0, 10) })}
            {input("email", "Email address", "email")}
            {input("phone_number", "Phone number", "tel", true, { maxLength: 30 })}
            {select("gender", "Gender", ["Male", "Female"])}
            {input("denomination", "Denomination")}
          </div>

          <h2>NYSC Information</h2>
          <div className="dlcf-form-grid">
            {select("batch", "Batch", ["Batch A", "Batch B", "Batch C"])}
            {input("year", "Year", "number", true, { min: 2000, max: 2200 })}
            {select("stream", "Stream", ["Stream I", "Stream II", "Stream III"])}
            {input("ppa", "Place of Primary Assignment (PPA)")}
            {input("local_government_deployed_to", "Local government deployed to")}
            {input("state_of_origin", "State of origin")}
            {input("course_of_study", "Course of study")}
          </div>

          <h2>Contact and Additional Details</h2>
          <div className="dlcf-form-grid">
            <label className="dlcf-form-field dlcf-form-full">
              <span>Residential address *</span>
              <textarea
                name="residential_address"
                value={form.residential_address}
                onChange={handleChange}
                rows="3"
                required
                aria-invalid={Boolean(fieldErrors.residential_address)}
              />
              {fieldErrors.residential_address && (
                <small className="dlcf-field-error">{fieldErrors.residential_address}</small>
              )}
            </label>
            <label className="dlcf-form-field dlcf-form-full">
              <span>Additional information (optional)</span>
              <textarea
                name="additional_information"
                value={form.additional_information}
                onChange={handleChange}
                rows="4"
                maxLength="3000"
                placeholder="Any other information you would like to provide"
              />
              {fieldErrors.additional_information && (
                <small className="dlcf-field-error">{fieldErrors.additional_information}</small>
              )}
            </label>
          </div>

          {success && <p className="dlcf-form-success" role="status">{success}</p>}
          {error && <p className="dlcf-form-error" role="alert">{error}</p>}

          <button className="dlcf-form-submit" type="submit" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Registration"}
          </button>
        </form>
      </section>
    </main>
  );
}
