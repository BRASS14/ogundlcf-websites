
import React, { useEffect, useRef, useState } from "react";
import api from "../../services/api";
import "./ManageTestimonies.css";

const blank = () => ({
  full_name: "",
  description: "",
  event_place: "",
  picture: null,
  is_published: false,
});

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ManageTestimonies() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(blank());
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(true);

  const previewUrlRef = useRef(null);

  // Release temporary image preview URLs.
  const clearPreviewUrl = () => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  };

  // Load all testimonies from the backend.
  const load = async () => {
    try {
      const { data } = await api.get("/api/admin/testimonies");

      setItems(
        Array.isArray(data.testimonies)
          ? data.testimonies
          : []
      );

      setError("");
    } catch (e) {
      setError(
        e.response?.data?.message ||
        "Could not load testimonies. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    load();

    return () => {
      clearPreviewUrl();
    };
  }, []);

  // Reset the form.
  const reset = () => {
    clearPreviewUrl();
    setForm(blank());
    setEditing(null);
    setPreview("");
    setError("");
  };

  // Handle form input changes.
  const change = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (name === "picture") {
      const file = files?.[0] || null;

      clearPreviewUrl();

      if (!file) {
        setForm((f) => ({ ...f, picture: null }));
        setPreview("");
        return;
      }

      if (!ALLOWED_TYPES.includes(file.type)) {
        setError("Please select a JPG, PNG or WEBP image.");
        e.target.value = "";
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        setError("Image size must not exceed 5MB.");
        e.target.value = "";
        return;
      }

      const objectUrl = URL.createObjectURL(file);
      previewUrlRef.current = objectUrl;

      setForm((f) => ({ ...f, picture: file }));
      setPreview(objectUrl);
      setError("");
      return;
    }

    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit a new testimony or update an existing one.
  const submit = async (e) => {
    e.preventDefault();

    if (saving) return;

    setSaving(true);
    setError("");
    setMessage("");

    const data = new FormData();

    data.append("full_name", form.full_name.trim());
    data.append("description", form.description.trim());
    data.append("event_place", form.event_place.trim());
    data.append("is_published", form.is_published ? "1" : "0");

    if (form.picture) {
      data.append("picture", form.picture);
    }

    try {
      if (editing) {
        // Laravel method spoofing for multipart PUT requests.
        data.append("_method", "PUT");

        await api.post(
          `/api/admin/testimonies/${editing}`,
          data
        );
      } else {
        await api.post("/api/admin/testimonies", data);
      }

      setMessage(
        editing
          ? "Testimony updated successfully."
          : "Testimony added successfully."
      );

      reset();
      await load();
    } catch (e) {
      const errors = e.response?.data?.errors;

      setError(
        errors
          ? Object.values(errors).flat().join(" ")
          : e.response?.data?.message ||
            "Unable to save testimony. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Load a testimony into the form for editing.
  const edit = (item) => {
    clearPreviewUrl();

    setEditing(item.id);

    setForm({
      full_name: item.full_name || "",
      description: item.description || "",
      event_place: item.event_place || "",
      picture: null,
      is_published: Boolean(item.is_published),
    });

    setPreview(item.picture_url || "");
    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete a testimony.
  const remove = async (item) => {
    const confirmed = window.confirm(
      `Delete testimony from ${item.full_name}?`
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await api.delete(`/api/admin/testimonies/${item.id}`);

      if (editing === item.id) {
        reset();
      }

      setMessage("Testimony deleted successfully.");
      await load();
    } catch (e) {
      setError(
        e.response?.data?.message ||
        "Could not delete testimony. Please try again."
      );
    }
  };

  return (
    <main className="manage-testimonies">
      <h1>Manage Testimonies</h1>

      <p>
        Add, edit, publish or delete fellowship testimonies.
      </p>

      {message && (
        <p className="testimony-success" role="status">
          {message}
        </p>
      )}

      {error && (
        <p className="testimony-error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={submit} className="testimony-form">
        <h2>
          {editing ? "Edit Testimony" : "Add Testimony"}
        </h2>

        <label>
          Full name
          <input
            type="text"
            name="full_name"
            value={form.full_name}
            onChange={change}
            required
            maxLength={255}
          />
        </label>

        <label>
          Event / Place
          <input
            type="text"
            name="event_place"
            value={form.event_place}
            onChange={change}
            required
            maxLength={255}
          />
        </label>

        <label>
          Description of testimony
          <textarea
            name="description"
            value={form.description}
            onChange={change}
            rows={6}
            required
          />
        </label>

        <label>
          Picture (optional, JPG/PNG/WEBP, max 5MB)
          <input
            type="file"
            name="picture"
            accept="image/jpeg,image/png,image/webp"
            onChange={change}
          />
        </label>

        {preview && (
          <img
            className="testimony-preview"
            src={preview}
            alt="Testimony preview"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        )}

        <label className="testimony-check">
          <input
            type="checkbox"
            name="is_published"
            checked={form.is_published}
            onChange={change}
          />

          Publish on public Testimonies page
        </label>

        <div className="testimony-buttons">
          <button type="submit" disabled={saving}>
            {saving
              ? "Saving..."
              : editing
              ? "Save Changes"
              : "Add Testimony"}
          </button>

          {editing && (
            <button
              type="button"
              className="secondary"
              onClick={reset}
              disabled={saving}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>Uploaded Testimonies</h2>

      {busy ? (
        <p>Loading testimonies...</p>
      ) : items.length === 0 ? (
        <p>No testimonies uploaded yet.</p>
      ) : (
        <div className="testimony-admin-grid">
          {items.map((item) => (
            <article
              className="testimony-admin-card"
              key={item.id}
            >
              {item.picture_url && (
                <img
                  src={item.picture_url}
                  alt={item.full_name || "Testimony"}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}

              <h3>{item.full_name}</h3>

              <p>
                <strong>Event / Place:</strong>{" "}
                {item.event_place}
              </p>

              <p>{item.description}</p>

              <p className="testimony-status">
                {item.is_published ? "Published" : "Draft"}
              </p>

              <div className="testimony-buttons">
                <button
                  type="button"
                  onClick={() => edit(item)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="danger"
                  onClick={() => remove(item)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
