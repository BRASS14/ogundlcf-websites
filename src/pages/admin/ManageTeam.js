
import React, { useEffect, useState } from "react";
import {
  FaUsers,
  FaUserTie,
  FaPlus,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
} from "react-icons/fa";

import api from "../../services/api";
import "./ManageTeam.css";

// =========================================
// MANAGE TEAM COMPONENT
// =========================================

const initialForm = {
  year: new Date().getFullYear(),
  name: "",
  position: "",
  sort_order: 0,
  photo: null,
};

const ManageTeam = () => {
  const [executives, setExecutives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // =========================================
  // FETCH EXECUTIVES
  // =========================================

  const fetchExecutives = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/admin/executives");

      const records = response.data.executives || [];

      setExecutives(
        [...records].sort((a, b) => {
          return (
            Number(b.year) - Number(a.year) ||
            Number(a.sort_order || 0) -
              Number(b.sort_order || 0)
          );
        })
      );
    } catch (err) {
      console.error("Error fetching executives:", err);

      setError(
        err.response?.data?.message ||
          "Unable to load executive records. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExecutives();
  }, []);

  // =========================================
  // FORM INPUT HANDLING
  // =========================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0] || null;

    setForm((previous) => ({
      ...previous,
      photo: file,
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);

    const fileInput = document.getElementById("executive-photo");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  // =========================================
  // ADD EXECUTIVE
  // =========================================

  const openAddForm = () => {
    setForm({
      ...initialForm,
      year: new Date().getFullYear(),
    });

    setEditingId(null);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  // =========================================
  // EDIT EXECUTIVE
  // =========================================

  const handleEdit = (executive) => {
    setEditingId(executive.id);

    setForm({
      year: executive.year || "",
      name: executive.name || "",
      position: executive.position || "",
      sort_order: executive.sort_order || 0,
      photo: null,
    });

    setError("");
    setSuccess("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================================
  // SAVE EXECUTIVE
  // =========================================

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.name.trim() || !form.position.trim() || !form.year) {
      setError("Please complete all required fields.");
      return;
    }

    try {
      setSaving(true);

      const formData = new FormData();

      formData.append("year", String(form.year));
      formData.append("name", form.name.trim());
      formData.append("position", form.position.trim());
      formData.append("sort_order", String(form.sort_order || 0));

      if (form.photo) {
        formData.append("photo", form.photo);
      }

      if (editingId) {
        // Laravel update route uses POST with multipart data.
        formData.append("_method", "PUT");

        await api.post(
          `/api/admin/executives/${editingId}`,
          formData
        );

        setSuccess("Executive updated successfully.");
      } else {
        await api.post(
          "/api/admin/executives",
          formData
        );

        setSuccess("Executive added successfully.");
      }

      resetForm();
      await fetchExecutives();
    } catch (err) {
      console.error("Error saving executive:", err);

      const validationErrors = err.response?.data?.errors;

      if (validationErrors) {
        setError(
          Object.values(validationErrors)
            .flat()
            .join(" ")
        );
      } else {
        setError(
          err.response?.data?.message ||
            "Unable to save executive. Please try again."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // DELETE EXECUTIVE
  // =========================================

  const handleDelete = async (executive) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${executive.name}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await api.delete(
        `/api/admin/executives/${executive.id}`
      );

      setSuccess("Executive deleted successfully.");

      await fetchExecutives();
    } catch (err) {
      console.error("Error deleting executive:", err);

      setError(
        err.response?.data?.message ||
          "Unable to delete executive. Please try again."
      );
    }
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <main className="manage-team-page">

      {/* PAGE HEADER */}

      <header className="manage-team-header">
        <div>
          <span className="manage-team-eyebrow">
            <FaUsers />
            FELLOWSHIP ADMINISTRATION
          </span>

          <h1>Manage Team</h1>

          <p>
            Add, update and manage fellowship coordinators
            and executive records.
          </p>
        </div>

        <button
          type="button"
          className="manage-team-add-btn"
          onClick={openAddForm}
        >
          <FaPlus />
          Add Executive
        </button>
      </header>

      {/* FEEDBACK */}

      {error && (
        <div className="manage-team-alert error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="manage-team-alert success" role="status">
          {success}
        </div>
      )}

      {/* EXECUTIVE FORM */}

      {showForm && (
        <section className="manage-team-form-section">

          <div className="manage-team-form-heading">
            <div>
              <h2>
                {editingId ? "Update Executive" : "Add New Executive"}
              </h2>

              <p>
                Enter the executive's details below.
              </p>
            </div>

            <button
              type="button"
              className="manage-team-close-btn"
              onClick={resetForm}
              aria-label="Close form"
            >
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="manage-team-form-grid">

              <div className="manage-team-field">
                <label htmlFor="executive-name">
                  Full Name *
                </label>

                <input
                  id="executive-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter full name"
                  required
                />
              </div>

              <div className="manage-team-field">
                <label htmlFor="executive-position">
                  Position *
                </label>

                <input
                  id="executive-position"
                  type="text"
                  name="position"
                  value={form.position}
                  onChange={handleChange}
                  placeholder="Enter executive position"
                  required
                />
              </div>

              <div className="manage-team-field">
                <label htmlFor="executive-year">
                  Year *
                </label>

                <input
                  id="executive-year"
                  type="number"
                  name="year"
                  min="2000"
                  max="2100"
                  value={form.year}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="manage-team-field">
                <label htmlFor="executive-sort-order">
                  Display Order
                </label>

                <input
                  id="executive-sort-order"
                  type="number"
                  name="sort_order"
                  min="0"
                  value={form.sort_order}
                  onChange={handleChange}
                />
              </div>

              <div className="manage-team-field full-width">
                <label htmlFor="executive-photo">
                  Executive Photograph
                </label>

                <input
                  id="executive-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                />

                <small>
                  {editingId
                    ? "Leave empty to retain the existing photograph."
                    : "Upload a JPG, PNG or WEBP photograph."}
                </small>
              </div>

            </div>

            <div className="manage-team-form-actions">
              <button
                type="button"
                className="manage-team-cancel-btn"
                onClick={resetForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="manage-team-save-btn"
                disabled={saving}
              >
                <FaSave />
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Executive"
                    : "Save Executive"}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* EXECUTIVE RECORDS */}

      <section className="manage-team-records">

        <div className="manage-team-records-heading">
          <div>
            <h2>Executive Records</h2>
            <p>
              Manage the fellowship's executive history.
            </p>
          </div>

          <span className="manage-team-count">
            {executives.length} Records
          </span>
        </div>

        {loading ? (
          <div className="manage-team-loading">
            Loading executive records...
          </div>
        ) : executives.length === 0 ? (
          <div className="manage-team-empty">
            <FaUserTie />

            <h3>No Executive Records Yet</h3>

            <p>
              Add an executive to get started.
            </p>

            <button
              type="button"
              onClick={openAddForm}
              className="manage-team-add-btn"
            >
              <FaPlus />
              Add First Executive
            </button>
          </div>
        ) : (
          <div className="manage-team-table-wrapper">
            <table className="manage-team-table">
              <thead>
                <tr>
                  <th>Photograph</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Year</th>
                  <th>Order</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {executives.map((executive) => (
                  <tr key={executive.id}>
                    <td>
                      <img
                        src={
                          executive.photo_url ||
                          "/images/default-profile.png"
                        }
                        alt={executive.name}
                        className="manage-team-avatar"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src =
                            "/images/default-profile.png";
                        }}
                      />
                    </td>

                    <td>{executive.name}</td>

                    <td>{executive.position}</td>

                    <td>{executive.year}</td>

                    <td>{executive.sort_order ?? 0}</td>

                    <td>
                      <div className="manage-team-actions">
                        <button
                          type="button"
                          className="manage-team-edit-btn"
                          onClick={() => handleEdit(executive)}
                          aria-label={`Edit ${executive.name}`}
                          title="Edit executive"
                        >
                          <FaEdit />
                        </button>

                        <button
                          type="button"
                          className="manage-team-delete-btn"
                          onClick={() => handleDelete(executive)}
                          aria-label={`Delete ${executive.name}`}
                          title="Delete executive"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </main>
  );
};

export default ManageTeam;
