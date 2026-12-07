
import React, { useEffect, useState } from "react";

import {
    FaPlus,
    FaEdit,
    FaTrash,
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaImage,
    FaTimes,
    FaSave,
} from "react-icons/fa";

import api from "../../services/api";
import "./ManageEvents.css";

const initialForm = {
    title: "",
    event_date: "",
    end_date: "",
    location: "",
    description: "",
    status: "upcoming",
    flyer: null,
};

const ManageEvents = () => {
    const [events, setEvents] = useState([]);
    const [totalEvents, setTotalEvents] = useState(0);

    const [form, setForm] = useState(initialForm);

    const [editingId, setEditingId] = useState(null);
    const [preview, setPreview] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch events from Laravel
    const fetchEvents = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/api/admin/events");

            const eventData = response.data?.events;

            const eventList = Array.isArray(eventData)
                ? eventData
                : Array.isArray(eventData?.data)
                ? eventData.data
                : [];

            setEvents(eventList);

            setTotalEvents(
                typeof eventData?.total === "number"
                    ? eventData.total
                    : eventList.length
            );

        } catch (err) {
            console.error("Fetch Events Error:", err);

            setEvents([]);
            setTotalEvents(0);

            setError(
                err.response?.data?.message ||
                "Unable to load events. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    // Handle text inputs
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle flyer upload
    const handleFlyerChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Please upload a JPG, PNG or WEBP image.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Flyer size must not exceed 5MB.");
            e.target.value = "";
            return;
        }

        setForm((prev) => ({
            ...prev,
            flyer: file,
        }));

        setPreview(URL.createObjectURL(file));
        setError("");
    };

    // Reset form
    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
        setPreview("");
        setError("");
    };

    // Prepare event for editing
    const handleEdit = (event) => {
        setEditingId(event.id);

        setForm({
            title: event.title || "",
            event_date: event.event_date?.substring(0, 10) || "",
            end_date: event.end_date?.substring(0, 10) || "",
            location: event.location || "",
            description: event.description || "",
            status: event.status || "upcoming",
            flyer: null,
        });

        setPreview(event.flyer_url || "");
        setError("");
        setSuccess("");

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Save new event or update existing event
    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);
        setError("");
        setSuccess("");

        try {
            const formData = new FormData();

            formData.append("title", form.title.trim());
            formData.append("event_date", form.event_date);

            formData.append(
                "end_date",
                form.end_date || ""
            );

            formData.append("location", form.location.trim());
            formData.append("description", form.description.trim());
            formData.append("status", form.status);

            // Publish the event immediately
            formData.append("is_published", "1");

            if (form.flyer) {
                formData.append("flyer", form.flyer);
            }

            if (editingId) {
                // Laravel method spoofing for multipart PUT requests
                formData.append("_method", "PUT");

                await api.post(
                    `/api/admin/events/${editingId}`,
                    formData
                );

                setSuccess("Event updated successfully.");

            } else {
                if (!form.flyer) {
                    setError("Please upload an event flyer.");
                    return;
                }

                await api.post(
                    "/api/admin/events",
                    formData
                );

                setSuccess("Event created and published successfully.");
            }

            resetForm();

            await fetchEvents();

        } catch (err) {
            console.error("Save Event Error:", err);

            const validationErrors = err.response?.data?.errors;

            setError(
                validationErrors
                    ? Object.values(validationErrors).flat().join(" ")
                    : err.response?.data?.message ||
                      "Something went wrong. Please try again."
            );

        } finally {
            setSaving(false);
        }
    };

    // Delete event
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this event? This action cannot be undone."
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");

        try {
            await api.delete(`/api/admin/events/${id}`);

            setEvents((prev) =>
                prev.filter((event) => event.id !== id)
            );

            setTotalEvents((prev) => Math.max(0, prev - 1));

            setSuccess("Event deleted successfully.");

            if (editingId === id) {
                resetForm();
            }

            // Refresh database results and pagination total
            await fetchEvents();

        } catch (err) {
            console.error("Delete Event Error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to delete this event. Please try again."
            );
        }
    };

    return (
        <div className="manage-events">

            {/* Page Header */}
            <div className="manage-events-header">

                <div>
                    <h2>Manage Events</h2>

                    <p>
                        Create, edit and manage fellowship events.
                    </p>
                </div>

                <span className="events-total">
                    {totalEvents} Events
                </span>

            </div>

            {/* Error Message */}
            {error && (
                <div className="event-alert event-alert-error">
                    {error}
                </div>
            )}

            {/* Success Message */}
            {success && (
                <div className="event-alert event-alert-success">
                    {success}
                </div>
            )}

            {/* Event Form */}
            <div className="event-form-card">

                <h3>
                    {editingId ? (
                        <>
                            <FaEdit /> Edit Event
                        </>
                    ) : (
                        <>
                            <FaPlus /> Add New Event
                        </>
                    )}
                </h3>

                <form onSubmit={handleSubmit}>

                    <div className="event-form-grid">

                        {/* Event Title */}
                        <div className="event-form-group">

                            <label htmlFor="title">
                                Event Title
                            </label>

                            <input
                                id="title"
                                type="text"
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter event title"
                                maxLength={255}
                                required
                            />

                        </div>

                        {/* Start Date */}
                        <div className="event-form-group">

                            <label htmlFor="event_date">
                                Event Start Date
                            </label>

                            <input
                                id="event_date"
                                type="date"
                                name="event_date"
                                value={form.event_date}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* End Date */}
                        <div className="event-form-group">

                            <label htmlFor="end_date">
                                Event End Date (Optional)
                            </label>

                            <input
                                id="end_date"
                                type="date"
                                name="end_date"
                                value={form.end_date}
                                onChange={handleChange}
                                min={form.event_date || undefined}
                            />

                        </div>

                        {/* Event Location */}
                        <div className="event-form-group">

                            <label htmlFor="location">
                                Event Location
                            </label>

                            <input
                                id="location"
                                type="text"
                                name="location"
                                value={form.location}
                                onChange={handleChange}
                                placeholder="Enter event location"
                                maxLength={255}
                                required
                            />

                        </div>

                        {/* Event Status */}
                        <div className="event-form-group">

                            <label htmlFor="status">
                                Event Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option value="upcoming">
                                    Upcoming
                                </option>

                                <option value="past">
                                    Past
                                </option>

                            </select>

                        </div>

                        {/* Event Description */}
                        <div className="event-form-group full-width">

                            <label htmlFor="description">
                                Event Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Write a description of the event..."
                                rows="4"
                                required
                            />

                        </div>

                        {/* Event Flyer */}
                        <div className="event-form-group full-width">

                            <label htmlFor="flyer">
                                <FaImage /> Event Flyer
                            </label>

                            <input
                                id="flyer"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFlyerChange}
                                required={!editingId}
                            />

                            <small>
                                Maximum file size: 5MB.
                                Supported formats: JPG, PNG and WEBP.
                            </small>

                            {preview && (
                                <div className="flyer-preview">

                                    <img
                                        src={preview}
                                        alt="Event flyer preview"
                                    />

                                </div>
                            )}

                        </div>

                    </div>

                    {/* Form Actions */}
                    <div className="event-form-actions">

                        <button
                            type="submit"
                            className="event-save-btn"
                            disabled={saving}
                        >
                            <FaSave />

                            {saving
                                ? "Saving..."
                                : editingId
                                ? "Update Event"
                                : "Publish Event"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="event-cancel-btn"
                                onClick={resetForm}
                                disabled={saving}
                            >
                                <FaTimes />
                                Cancel Editing
                            </button>
                        )}

                    </div>

                </form>

            </div>

            {/* Events List */}
            <div className="event-list-card">

                <h3>All Events</h3>

                {loading ? (

                    <p>Loading events...</p>

                ) : events.length === 0 ? (

                    <div className="no-events">

                        <FaCalendarAlt />

                        <p>
                            No events have been created yet.
                        </p>

                    </div>

                ) : (

                    <div className="admin-events-list">

                        {events.map((event) => (

                            <div
                                className="admin-event-item"
                                key={event.id}
                            >

                                {/* Event Image */}
                                <div className="admin-event-image">

                                    {event.flyer_url ? (

                                        <img
                                            src={event.flyer_url}
                                            alt={event.title}
                                        />

                                    ) : (

                                        <FaImage />

                                    )}

                                </div>

                                {/* Event Information */}
                                <div className="admin-event-info">

                                    <h4>{event.title}</h4>

                                    <p>
                                        <FaCalendarAlt />

                                        {event.event_date}

                                        {event.end_date &&
                                            event.end_date !== event.event_date &&
                                            ` - ${event.end_date}`}
                                    </p>

                                    <p>
                                        <FaMapMarkerAlt />
                                        {event.location}
                                    </p>

                                    <span
                                        className={`admin-event-status ${event.status}`}
                                    >
                                        {event.status}
                                    </span>

                                    <span
                                        className={`admin-event-status ${
                                            event.is_published
                                                ? "published"
                                                : "unpublished"
                                        }`}
                                    >
                                        {event.is_published
                                            ? "Published"
                                            : "Unpublished"}
                                    </span>

                                </div>

                                {/* Event Actions */}
                                <div className="admin-event-actions">

                                    <button
                                        type="button"
                                        className="edit-event-btn"
                                        onClick={() => handleEdit(event)}
                                    >
                                        <FaEdit />
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-event-btn"
                                        onClick={() => handleDelete(event.id)}
                                    >
                                        <FaTrash />
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </div>
    );
};

export default ManageEvents;
