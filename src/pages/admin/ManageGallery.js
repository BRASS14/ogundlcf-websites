import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./ManageGallery.css";

const CATEGORIES = [
  "Sunday Worship Service",
  "Special Programs",
  "Sendforth",
  "Ordination",
];

const emptyForm = {
  category: CATEGORIES[0],
  title: "",
  event_date: "",
  description: "",
  is_published: true,
};

export default function ManageGallery() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [files, setFiles] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadItems = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/api/admin/gallery");
      setItems(response.data?.pictures?.data || response.data?.pictures || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load gallery records.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const changeField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const chooseFiles = (event) => {
    const selected = Array.from(event.target.files || []);
    if (selected.length > 10) {
      setError("You can upload a maximum of 10 pictures in one batch.");
      event.target.value = "";
      setFiles([]);
      return;
    }
    setError("");
    setFiles(selected);
  };

  const resetForm = () => {
    setForm(emptyForm);
    setFiles([]);
    setEditing(null);
    const input = document.getElementById("gallery-files");
    if (input) input.value = "";
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!editing && files.length === 0) {
      setError("Please select at least one picture.");
      return;
    }
    if (!editing && files.length > 10) {
      setError("A maximum of 10 pictures is allowed per upload.");
      return;
    }

    const data = new FormData();
    data.append("category", form.category);
    data.append("title", form.title);
    data.append("event_date", form.event_date);
    data.append("description", form.description);
    data.append("is_published", form.is_published ? "1" : "0");

    if (editing) {
      if (files[0]) data.append("image", files[0]);
    } else {
      files.forEach((file) => data.append("images[]", file));
    }

    setSaving(true);
    try {
      if (editing) {
        await api.post(`/api/admin/gallery/${editing.id}`, data);
        setMessage("Gallery picture updated successfully.");
      } else {
        const response = await api.post("/api/admin/gallery", data);
        setMessage(response.data?.message || "Pictures uploaded successfully.");
      }
      resetForm();
      await loadItems();
    } catch (err) {
      const validation = err.response?.data?.errors;
      setError(
        validation
          ? Object.values(validation).flat().join(" ")
          : err.response?.data?.message || "Unable to save gallery pictures."
      );
    } finally {
      setSaving(false);
    }
  };

  const editItem = (item) => {
    setEditing(item);
    setForm({
      category: item.category,
      title: item.title || "",
      event_date: item.event_date || "",
      description: item.description || "",
      is_published: Boolean(item.is_published),
    });
    setFiles([]);
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteItem = async (item) => {
    if (!window.confirm("Delete this gallery picture permanently?")) return;
    setError("");
    setMessage("");
    try {
      await api.delete(`/api/admin/gallery/${item.id}`);
      setMessage("Picture deleted successfully.");
      await loadItems();
      if (editing?.id === item.id) resetForm();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete this picture.");
    }
  };

  return (
    <main className="manage-gallery">
      <header className="manage-gallery-header">
        <h1>Manage Gallery</h1>
        <p>Upload and organise pictures for the public DLCF gallery.</p>
      </header>

      <form className="manage-gallery-form" onSubmit={submit}>
        <h2>{editing ? "Edit Gallery Picture" : "Upload Pictures"}</h2>

        <label>
          Gallery category
          <select name="category" value={form.category} onChange={changeField} required>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>

        <label>
          Title (optional)
          <input name="title" value={form.title} onChange={changeField} maxLength="150" />
        </label>

        <label>
          Event date
          <input type="date" name="event_date" value={form.event_date} onChange={changeField} />
        </label>

        <label>
          Description (optional)
          <textarea name="description" value={form.description} onChange={changeField} rows="3" />
        </label>

        <label>
          {editing ? "Replace picture (optional)" : "Choose pictures (maximum 10 per upload)"}
          <input
            id="gallery-files"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple={!editing}
            onChange={chooseFiles}
            required={!editing}
          />
        </label>

        {files.length > 0 && (
          <p className="manage-gallery-file-count">
            {files.length} picture{files.length === 1 ? "" : "s"} selected
          </p>
        )}

        {editing?.image_url && (
          <div className="manage-gallery-current-image">
            <span>Current picture</span>
            <img src={editing.image_url} alt={editing.title || "Current gallery item"} />
          </div>
        )}

        <label className="manage-gallery-checkbox">
          <input
            type="checkbox"
            name="is_published"
            checked={form.is_published}
            onChange={changeField}
          />
          Publish on public Gallery page
        </label>

        <div className="manage-gallery-actions">
          <button type="submit" disabled={saving}>
            {saving ? "Saving..." : editing ? "Save Changes" : "Upload Pictures"}
          </button>
          {editing && (
            <button type="button" className="secondary" onClick={resetForm}>
              Cancel
            </button>
          )}
        </div>
        {message && <p className="manage-gallery-success" role="status">{message}</p>}
        {error && <p className="manage-gallery-error" role="alert">{error}</p>}
      </form>

      <section className="manage-gallery-list">
        <div className="manage-gallery-list-heading">
          <h2>Uploaded Pictures</h2>
          <button type="button" className="secondary" onClick={loadItems}>Refresh</button>
        </div>
        {loading ? (
          <p>Loading gallery records...</p>
        ) : items.length === 0 ? (
          <p>No gallery pictures have been uploaded yet.</p>
        ) : (
          <div className="manage-gallery-grid">
            {items.map((item) => (
              <article className="manage-gallery-card" key={item.id}>
                <img src={item.image_url} alt={item.title || item.category} />
                <div className="manage-gallery-card-body">
                  <strong>{item.title || item.category}</strong>
                  <span>{item.category}</span>
                  <small>{item.event_date || "Date not specified"}</small>
                  <small>{item.is_published ? "Published" : "Draft"}</small>
                  <div className="manage-gallery-card-actions">
                    <button type="button" onClick={() => editItem(item)}>Edit</button>
                    <button type="button" className="danger" onClick={() => deleteItem(item)}>Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
