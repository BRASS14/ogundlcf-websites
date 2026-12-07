
import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./ManageLivestream.css";

const initialForm = {
    title: "",
    description: "",
    videoUrl: "",
    active: true,
};

// Validate supported YouTube and Vimeo video URLs.
const validateBroadcastUrl = (value) => {
    if (!value || typeof value !== "string") {
        return "Please enter a valid YouTube or Vimeo video link.";
    }

    try {
        const url = new URL(value.trim());
        const host = url.hostname.toLowerCase().replace(/^www\./, "");

        if (url.protocol !== "https:") {
            return "Please use a secure HTTPS video link.";
        }

        const segments = url.pathname.split("/").filter(Boolean);

        let validVideo = false;

        // YouTube short links
        if (host === "youtu.be") {
            validVideo = /^[A-Za-z0-9_-]{6,}$/.test(segments[0] || "");
        }

        // YouTube standard, mobile and privacy-enhanced links
        else if (
            host === "youtube.com" ||
            host === "m.youtube.com" ||
            host === "youtube-nocookie.com"
        ) {
            let videoId = null;

            if (url.pathname === "/watch") {
                videoId = url.searchParams.get("v");
            } else if (
                host === "youtube-nocookie.com" &&
                segments[0] === "embed"
            ) {
                videoId = segments[1];
            } else if (
                ["live", "shorts", "embed"].includes(segments[0])
            ) {
                videoId = segments[1];
            }

            validVideo = /^[A-Za-z0-9_-]{6,}$/.test(videoId || "");
        }

        // Vimeo standard and player links
        else if (
            host === "vimeo.com" ||
            host === "player.vimeo.com"
        ) {
            if (
                host === "player.vimeo.com" &&
                segments[0] === "video"
            ) {
                validVideo = /^\d+$/.test(segments[1] || "");
            } else if (host === "vimeo.com") {
                validVideo = segments.some(
                    (segment) => /^\d+$/.test(segment)
                );
            }
        }

        if (!validVideo) {
            return "Please enter a valid YouTube or Vimeo video link, not an ordinary website or admin-page URL.";
        }

        return null;
    } catch {
        return "Please enter a valid video URL.";
    }
};
export default function ManageLivestream() {
    const [form, setForm] = useState(initialForm);
    const [livestreams, setLivestreams] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    const fetchLivestreams = async () => {
        try {
            const response = await api.get("/api/admin/livestream");
            setLivestreams(response.data.livestreams || []);
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to load livestreams. Please check your login."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLivestreams();
    }, []);

    const handleChange = (event) => {
        const { name, value, type, checked } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        // Validate video URL before saving.
        const urlError = validateBroadcastUrl(form.videoUrl);

        if (urlError) {
            setMessage(urlError);
            return;
        }

        setSaving(true);
        setMessage("");

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            video_url: form.videoUrl.trim(),
            is_active: form.active,
        };

        try {
            let response;

            if (editingId) {
                response = await api.put(
                    `/api/admin/livestream/${editingId}`,
                    payload
                );
            } else {
                response = await api.post(
                    "/api/admin/livestream",
                    payload
                );
            }

            setMessage(
                response.data.message ||
                (editingId
                    ? "Livestream updated successfully."
                    : "Livestream uploaded successfully.")
            );

            resetForm();
            await fetchLivestreams();
        } catch (error) {
            const errors = error.response?.data?.errors;

            const validationMessage = errors
                ? Object.values(errors).flat().join(" ")
                : null;

            setMessage(
                validationMessage ||
                error.response?.data?.message ||
                "Unable to save livestream. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (livestream) => {
        setEditingId(livestream.id);

        setForm({
            title: livestream.title || "",
            description: livestream.description || "",
            videoUrl: livestream.video_url || "",
            active: Boolean(livestream.is_active),
        });

        setMessage("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (livestream) => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${livestream.title}"?`
        );

        if (!confirmed) return;

        try {
            await api.delete(
                `/api/admin/livestream/${livestream.id}`
            );

            setMessage("Livestream deleted successfully.");

            if (editingId === livestream.id) {
                resetForm();
            }

            await fetchLivestreams();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to delete livestream. Please try again."
            );
        }
    };

    const handleToggleStatus = async (livestream) => {
        // Validate before activating an existing livestream.
        if (!livestream.is_active) {
            const urlError = validateBroadcastUrl(
                livestream.video_url
            );

            if (urlError) {
                setMessage(urlError);
                return;
            }
        }

        try {
            await api.put(
                `/api/admin/livestream/${livestream.id}`,
                {
                    title: livestream.title,
                    description: livestream.description || "",
                    video_url: livestream.video_url,
                    is_active: !livestream.is_active,
                }
            );

            setMessage(
                `Livestream ${
                    livestream.is_active
                        ? "deactivated"
                        : "activated"
                } successfully.`
            );

            await fetchLivestreams();
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to update livestream status."
            );
        }
    };

    return (
        <main className="manage-livestream">
            <h1>Manage Livestream</h1>

            <p>
                Add, edit and manage fellowship livestream broadcasts.
            </p>

            {message && (
                <p
                    className="livestream-admin-message"
                    role="status"
                >
                    {message}
                </p>
            )}

            <section className="livestream-admin-form-section">
                <h2>
                    {editingId
                        ? "Edit Livestream"
                        : "Add New Livestream"}
                </h2>

                <form onSubmit={handleSubmit}>
                    <label>
                        Livestream title

                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter livestream title"
                            maxLength={255}
                            required
                        />
                    </label>

                    <label>
                        Description

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Write a short description"
                        />
                    </label>

                    <label>
                        Video URL

                        <input
                            type="url"
                            name="videoUrl"
                            value={form.videoUrl}
                            onChange={handleChange}
                            placeholder="https://www.youtube.com/..."
                            required
                        />

                        <small>
                            Use a valid HTTPS YouTube or Vimeo video link.
                        </small>
                    </label>

                    <label className="livestream-admin-checkbox">
                        <input
                            type="checkbox"
                            name="active"
                            checked={form.active}
                            onChange={handleChange}
                        />

                        Make this livestream visible on the public page
                    </label>

                    <div className="livestream-admin-form-actions">
                        <button
                            type="submit"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Livestream"
                                    : "Upload Livestream"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="livestream-admin-cancel"
                                onClick={resetForm}
                            >
                                Cancel Editing
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className="livestream-admin-list-section">
                <div className="livestream-admin-list-heading">
                    <h2>Uploaded Livestreams</h2>

                    <span>
                        {livestreams.length} total
                    </span>
                </div>

                {loading ? (
                    <p>Loading livestreams...</p>
                ) : livestreams.length === 0 ? (
                    <p className="livestream-admin-empty">
                        No livestreams have been uploaded yet.
                    </p>
                ) : (
                    <div className="livestream-admin-list">
                        {livestreams.map((livestream) => (
                            <article
                                className="livestream-admin-card"
                                key={livestream.id}
                            >
                                <div className="livestream-admin-card-content">
                                    <div className="livestream-admin-card-title">
                                        <h3>{livestream.title}</h3>

                                        <span
                                            className={
                                                livestream.is_active
                                                    ? "livestream-status active"
                                                    : "livestream-status inactive"
                                            }
                                        >
                                            {livestream.is_active
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </div>

                                    <p>
                                        {livestream.description ||
                                            "No description provided."}
                                    </p>

                                    <a
                                        href={livestream.video_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        View video URL
                                    </a>
                                </div>

                                <div className="livestream-admin-card-actions">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleEdit(livestream)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="livestream-admin-toggle"
                                        onClick={() =>
                                            handleToggleStatus(livestream)
                                        }
                                    >
                                        {livestream.is_active
                                            ? "Deactivate"
                                            : "Activate"}
                                    </button>

                                    <button
                                        type="button"
                                        className="livestream-admin-delete"
                                        onClick={() =>
                                            handleDelete(livestream)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}
