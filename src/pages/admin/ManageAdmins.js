import React, { useState } from 'react';
import api from '../../services/api';
import './ManageAdmins.css';

const ManageAdmins = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [createdAdmin, setCreatedAdmin] = useState(null);

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        setMessage('');
        setCreatedAdmin(null);

        if (formData.password.length < 12) {
            setMessage('Password must contain at least 12 characters.');
            setMessageType('error');
            return;
        }

        if (formData.password !== formData.password_confirmation) {
            setMessage('The passwords do not match.');
            setMessageType('error');
            return;
        }

        try {
            setLoading(true);

            const response = await api.post(
                '/api/admin/register',
                formData
            );

            setCreatedAdmin(response.data?.user || null);
            setMessage(
                response.data?.message ||
                'Administrator account created successfully.'
            );
            setMessageType('success');

            setFormData({
                name: '',
                email: '',
                password: '',
                password_confirmation: '',
            });
        } catch (error) {
            const errors = error.response?.data?.errors;
            const firstError = errors
                ? Object.values(errors).flat()[0]
                : null;

            setMessage(
                firstError ||
                error.response?.data?.message ||
                'Unable to create the administrator account. Please try again.'
            );
            setMessageType('error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dlcf-manage-admins">
            <div className="dlcf-manage-admins-header">
                <div>
                    <span className="dlcf-manage-admins-eyebrow">
                        SUPER ADMINISTRATION
                    </span>

                    <h2>Manage Administrators</h2>

                    <p>
                        Create administrator accounts and manage access to
                        the Deeper Life Corpers Fellowship administration portal.
                    </p>
                </div>

                <div className="dlcf-manage-admins-header-icon">
                    <span aria-hidden="true">♙</span>
                </div>
            </div>

            <div className="dlcf-manage-admins-notice">
                <strong>Administrator account registration</strong>
                <p>
                    New accounts are assigned the administrator role
                    automatically. An email verification link is sent to
                    the registered email address.
                </p>
            </div>

            <div className="dlcf-manage-admins-content">
                <section className="dlcf-manage-admins-form-card">
                    <div className="dlcf-manage-admins-section-heading">
                        <div className="dlcf-manage-admins-section-icon">
                            +
                        </div>

                        <div>
                            <h3>Create Administrator</h3>
                            <p>
                                Enter the details of the new administrator.
                            </p>
                        </div>
                    </div>

                    {message && (
                        <div
                            className={`dlcf-admin-feedback ${messageType}`}
                            role="alert"
                        >
                            {message}
                        </div>
                    )}

                    {createdAdmin && (
                        <div className="dlcf-created-admin">
                            <h4>Account details</h4>

                            <p>
                                <span>Name</span>
                                <strong>{createdAdmin.name}</strong>
                            </p>

                            <p>
                                <span>Email</span>
                                <strong>{createdAdmin.email}</strong>
                            </p>

                            <p>
                                <span>Role</span>
                                <strong>{createdAdmin.role}</strong>
                            </p>

                            <p>
                                <span>Email verification</span>
                                <strong>
                                    {createdAdmin.email_verified_at
                                        ? 'Verified'
                                        : 'Pending'}
                                </strong>
                            </p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="dlcf-admin-form-group">
                            <label htmlFor="admin-name">
                                Full Name
                            </label>

                            <input
                                id="admin-name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter administrator's full name"
                                required
                                maxLength={255}
                                autoComplete="name"
                            />
                        </div>

                        <div className="dlcf-admin-form-group">
                            <label htmlFor="admin-email">
                                Email Address
                            </label>

                            <input
                                id="admin-email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                                maxLength={255}
                                autoComplete="email"
                            />
                        </div>

                        <div className="dlcf-admin-form-row">
                            <div className="dlcf-admin-form-group">
                                <label htmlFor="admin-password">
                                    Password
                                </label>

                                <input
                                    id="admin-password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Minimum 12 characters"
                                    minLength={12}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>

                            <div className="dlcf-admin-form-group">
                                <label htmlFor="admin-password-confirmation">
                                    Confirm Password
                                </label>

                                <input
                                    id="admin-password-confirmation"
                                    type="password"
                                    name="password_confirmation"
                                    value={formData.password_confirmation}
                                    onChange={handleChange}
                                    placeholder="Confirm password"
                                    minLength={12}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>
                        </div>

                        <div className="dlcf-admin-form-note">
                            Passwords must contain at least 12 characters.
                        </div>

                        <button
                            type="submit"
                            className="dlcf-admin-submit-button"
                            disabled={loading}
                        >
                            {loading
                                ? 'Creating Account...'
                                : 'Create Administrator'}
                        </button>
                    </form>
                </section>

                <aside className="dlcf-manage-admins-info-card">
                    <div className="dlcf-admin-info-icon">i</div>

                    <h3>Important Information</h3>

                    <ul>
                        <li>
                            Only Super Admins can access this page.
                        </li>
                        <li>
                            New accounts are assigned the admin role.
                        </li>
                        <li>
                            Administrators must verify their email before
                            logging in.
                        </li>
                        <li>
                            The registration endpoint automatically approves
                            newly created accounts.
                        </li>
                    </ul>

                    <div className="dlcf-admin-management-status">
                        <strong>More management features</strong>
                        <p>
                            Viewing all administrators, changing roles,
                            editing account details and deactivating accounts
                            require additional backend API endpoints.
                        </p>
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default ManageAdmins;