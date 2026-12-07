
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import './ManageForms.css';

const formFields = [
    ['Registration Reference', 'registration_reference'],
    ['Full Name', 'name'],
    ['Date of Birth', 'date_of_birth'],
    ['Email Address', 'email'],
    ['Phone Number', 'phone_number'],
    ['Gender', 'gender'],
    ['Denomination', 'denomination'],
    ['Batch', 'batch'],
    ['Year', 'year'],
    ['Stream', 'stream'],
    ['PPA', 'ppa'],
    ['Local Government Deployed To', 'local_government_deployed_to'],
    ['State of Origin', 'state_of_origin'],
    ['Course of Study', 'course_of_study'],
    ['Residential Address', 'residential_address'],
    ['Additional Information', 'additional_information'],
];

const ManageForms = () => {
    const [registrations, setRegistrations] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedForm, setSelectedForm] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch registration submissions from Laravel
    const fetchRegistrations = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            setSuccess('');

            const response = await api.get('/api/admin/registrations');

            const data = response.data;

            // Supports both normal and Laravel paginated responses
            const records = Array.isArray(data)
                ? data
                : data?.registrations?.data ||
                  data?.registrations ||
                  data?.data ||
                  [];

            if (!Array.isArray(records)) {
                throw new Error('The server returned an unexpected response.');
            }

            setRegistrations(records);
        } catch (err) {
            console.error('Registration fetch error:', err);

            setError(
                err.response?.data?.message ||
                err.message ||
                'Unable to load form submissions. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchRegistrations();
    }, [fetchRegistrations]);

    // Search registration submissions
    const filteredRegistrations = useMemo(() => {
        const searchTerm = search.trim().toLowerCase();

        if (!searchTerm) {
            return registrations;
        }

        return registrations.filter((form) => {
            const searchableFields = [
                form.name,
                form.email,
                form.phone_number,
                form.registration_reference,
                form.batch,
                form.year,
                form.stream,
                form.ppa,
                form.local_government_deployed_to,
                form.state_of_origin,
            ];

            return searchableFields.some((value) =>
                String(value ?? '').toLowerCase().includes(searchTerm)
            );
        });
    }, [registrations, search]);

    // Format dates
    const formatDate = (date) => {
        if (!date) return '—';

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return '—';
        }

        return parsedDate.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
        });
    };

    // Delete a registration
    const handleDelete = async (form) => {
        if (!form?.id) {
            setError('This submission has no valid record ID.');
            return;
        }

        const confirmed = window.confirm(
            `Are you sure you want to delete the registration submitted by ${form.name || 'this applicant'}? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setDeletingId(form.id);
            setError('');
            setSuccess('');

            await api.delete(`/api/admin/registrations/${form.id}`);

            setRegistrations((previous) =>
                previous.filter((item) => item.id !== form.id)
            );

            if (selectedForm?.id === form.id) {
                setSelectedForm(null);
            }

            setSuccess('Registration submission deleted successfully.');
        } catch (err) {
            console.error('Registration deletion error:', err);

            setError(
                err.response?.data?.message ||
                'Unable to delete this submission. Please try again.'
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="manage-form-page">

            {/* Page Header */}
            <div className="manage-form-header">
                <h2>Manage Form Submissions</h2>
                <p>
                    View, search and manage registration submissions
                    received through the website.
                </p>
            </div>

            {/* Search and Refresh */}
            <div className="manage-form-toolbar">
                <input
                    type="search"
                    className="manage-form-search"
                    placeholder="Search by name, email, phone, batch or reference..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <button
                    type="button"
                    className="manage-form-refresh"
                    onClick={fetchRegistrations}
                    disabled={loading}
                >
                    {loading ? 'Loading...' : 'Refresh'}
                </button>
            </div>

            {/* Feedback Messages */}
            {error && (
                <div className="manage-form-error" role="alert">
                    {error}
                </div>
            )}

            {success && (
                <div className="manage-form-success" role="status">
                    {success}
                </div>
            )}

            {/* Registration Table */}
            <div className="manage-form-card">

                <div className="manage-form-card-header">
                    <h3>Registration Records</h3>

                    <span className="manage-form-count">
                        {filteredRegistrations.length} Submission(s)
                    </span>
                </div>

                {loading ? (
                    <div className="manage-form-loading">
                        Loading registration submissions...
                    </div>
                ) : filteredRegistrations.length === 0 ? (
                    <div className="manage-form-empty">
                        {search
                            ? 'No matching submissions found.'
                            : 'No registration submissions available yet.'}
                    </div>
                ) : (
                    <div className="manage-form-table-wrapper">
                        <table className="manage-form-table">
                            <thead>
                                <tr>
                                    <th>S/N</th>
                                    <th>Registration Reference</th>
                                    <th>Full Name</th>
                                    <th>Email Address</th>
                                    <th>Phone Number</th>
                                    <th>Batch</th>
                                    <th>Date Submitted</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRegistrations.map((form, index) => (
                                    <tr key={form.id}>
                                        <td>{index + 1}</td>

                                        <td>
                                            {form.registration_reference || '—'}
                                        </td>

                                        <td>{form.name || '—'}</td>

                                        <td>{form.email || '—'}</td>

                                        <td>{form.phone_number || '—'}</td>

                                        <td>{form.batch || '—'}</td>

                                        <td>{formatDate(form.created_at)}</td>

                                        <td>
                                            <div className="manage-form-actions">
                                                <button
                                                    type="button"
                                                    className="manage-form-view-button"
                                                    onClick={() =>
                                                        setSelectedForm(form)
                                                    }
                                                >
                                                    View
                                                </button>

                                                <button
                                                    type="button"
                                                    className="manage-form-delete-button"
                                                    onClick={() =>
                                                        handleDelete(form)
                                                    }
                                                    disabled={
                                                        deletingId === form.id
                                                    }
                                                >
                                                    {deletingId === form.id
                                                        ? 'Deleting...'
                                                        : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Registration Details Modal */}
            {selectedForm && (
                <div
                    className="manage-form-modal-overlay"
                    onClick={() => setSelectedForm(null)}
                >
                    <div
                        className="manage-form-modal"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="manage-form-modal-header">
                            <div>
                                <h3>Registration Details</h3>
                                <p>
                                    Complete information submitted by the applicant.
                                </p>
                            </div>

                            <button
                                type="button"
                                className="manage-form-modal-close"
                                onClick={() => setSelectedForm(null)}
                                aria-label="Close registration details"
                            >
                                &times;
                            </button>
                        </div>

                        <div className="manage-form-details-grid">
                            {formFields.map(([label, key]) => (
                                <div
                                    className="manage-form-detail-item"
                                    key={key}
                                >
                                    <span className="manage-form-detail-label">
                                        {label}
                                    </span>

                                    <span className="manage-form-detail-value">
                                        {selectedForm[key] || '—'}
                                    </span>
                                </div>
                            ))}

                            <div className="manage-form-detail-item">
                                <span className="manage-form-detail-label">
                                    Date Submitted
                                </span>

                                <span className="manage-form-detail-value">
                                    {formatDate(selectedForm.created_at)}
                                </span>
                            </div>
                        </div>

                        <div className="manage-form-modal-footer">
                            <button
                                type="button"
                                className="manage-form-delete-button"
                                onClick={() => handleDelete(selectedForm)}
                                disabled={deletingId === selectedForm.id}
                            >
                                {deletingId === selectedForm.id
                                    ? 'Deleting...'
                                    : 'Delete Submission'}
                            </button>

                            <button
                                type="button"
                                className="manage-form-close-button"
                                onClick={() => setSelectedForm(null)}
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ManageForms;
