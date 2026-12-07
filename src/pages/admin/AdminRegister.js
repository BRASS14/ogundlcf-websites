
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from 'react-icons/fa';

import api from '../../services/api';
import './AdminRegister.css';

const AdminRegister = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');

    setFieldErrors((previous) => ({
      ...previous,
      [name]: '',
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setFieldErrors({});

    if (formData.password !== formData.password_confirmation) {
      setError('Your passwords do not match.');
      return;
    }

    try {
      setSubmitting(true);

      await api.post('/api/admin/register', formData);

      setSuccess(true);

      setFormData({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
      });

    } catch (err) {
      const response = err.response?.data;

      if (response?.errors) {
        setFieldErrors(response.errors);
      }

      setError(
        response?.message ||
        'Registration request failed. Please try again.'
      );

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="admin-register-page">
      <div className="admin-register-card">

        <div className="admin-register-header">
          <div className="admin-register-logo">DLCF</div>

          <h2>Administrator Registration</h2>

          <p>
            Request access to the DLCF Administration Portal.
          </p>
        </div>

        {success ? (
          <div className="admin-register-success">
            <div className="success-icon">✓</div>

            <h4>Request Submitted</h4>

            <p>
              Your registration request has been received.
              The Super Admin will review your application.
              You cannot access the administration portal
              until your account is approved and verified.
            </p>

            <Link to="/admin/login" className="admin-register-submit">
              Return to Admin Login
            </Link>
          </div>
        ) : (
          <>
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <div className="admin-register-form-group">
                <label htmlFor="name">Full Name</label>

                <div className="admin-register-input">
                  <FaUser />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>

                {fieldErrors.name && (
                  <small className="text-danger">
                    {fieldErrors.name[0]}
                  </small>
                )}
              </div>

              <div className="admin-register-form-group">
                <label htmlFor="email">Email Address</label>

                <div className="admin-register-input">
                  <FaEnvelope />

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>

                {fieldErrors.email && (
                  <small className="text-danger">
                    {fieldErrors.email[0]}
                  </small>
                )}
              </div>

              <div className="admin-register-form-group">
                <label htmlFor="password">Password</label>

                <div className="admin-register-input">
                  <FaLock />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                {fieldErrors.password && (
                  <small className="text-danger">
                    {fieldErrors.password[0]}
                  </small>
                )}
              </div>

              <div className="admin-register-form-group">
                <label htmlFor="password_confirmation">
                  Confirm Password
                </label>

                <div className="admin-register-input">
                  <FaLock />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="password_confirmation"
                    name="password_confirmation"
                    placeholder="Confirm your password"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="register-password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label="Toggle confirmation password visibility"
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <div className="admin-register-notice">
                <strong>Approval Required</strong>

                <p>
                  Registration does not automatically grant
                  administrator access. Your application must
                  be approved by the Super Admin.
                </p>
              </div>

              <button
                type="submit"
                className="admin-register-submit"
                disabled={submitting}
              >
                {submitting
                  ? 'Submitting Request...'
                  : 'Request Administrator Access'}
              </button>

            </form>
          </>
        )}

        <div className="admin-register-footer">
          <p>Already have an approved administrator account?</p>

          <Link to="/admin/login">Sign in here</Link>

          <div>
            <Link to="/">Back to Website</Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminRegister;
