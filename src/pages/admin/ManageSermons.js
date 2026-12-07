
import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import './ManageSermons.css';

const initialForm = {
  title: '',
  description: '',
  category: 'Faith',
  media_type: '',
  youtube_url: '',
  sermon_date: '',
  is_published: false,
};

const categories = [
  'Faith',
  'Prayer',
  'Christian Living',
  'Encouragement',
  'Holiness',
  'Salvation',
  'Other',
];

const ManageSermons = () => {
  const [sermons, setSermons] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [media, setMedia] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSermons();
  }, []);

  // Fetch all sermons from the backend
  const fetchSermons = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await api.get('/api/admin/sermons');

      setSermons(response.data.sermons || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load sermons. Please check your admin login.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Handle text inputs and checkboxes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle audio and video uploads
  const handleMediaChange = (e) => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) {
      setMedia(null);
      return;
    }

    const allowedTypes = [
      'audio/mpeg',
      'audio/wav',
      'audio/x-wav',
      'audio/mp4',
      'audio/x-m4a',
      'video/mp4',
      'video/webm',
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError(
        'Unsupported file format. Please select MP3, WAV, M4A, MP4 or WEBM.'
      );

      e.target.value = '';
      setMedia(null);
      return;
    }

    if (selectedFile.size > 100 * 1024 * 1024) {
      setError('The maximum upload size is 100 MB.');
      e.target.value = '';
      setMedia(null);
      return;
    }

    setError('');
    setMedia(selectedFile);

    setForm((prev) => ({
      ...prev,
      media_type: selectedFile.type.startsWith('audio/')
        ? 'audio'
        : 'video',
      youtube_url: '',
    }));

    const youtubeInput = document.getElementById('sermon-youtube');

    if (youtubeInput) {
      youtubeInput.value = '';
    }
  };

  // Reset the form
  const resetForm = () => {
    setForm(initialForm);
    setMedia(null);
    setEditingId(null);

    const fileInput = document.getElementById('sermon-media');

    if (fileInput) {
      fileInput.value = '';
    }
  };

  // Add or update a sermon
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (!form.title.trim()) {
      setError('Please enter a sermon title.');
      return;
    }

    if (!form.category) {
      setError('Please select a sermon category.');
      return;
    }

    if (!editingId && !media && !form.youtube_url.trim()) {
      setError(
        'Please upload an audio/video file or provide a YouTube link.'
      );
      return;
    }

    if (form.youtube_url.trim()) {
      const youtubePattern =
        /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i;

      if (!youtubePattern.test(form.youtube_url.trim())) {
        setError('Please provide a valid YouTube URL.');
        return;
      }
    }

    const data = new FormData();

    data.append('title', form.title.trim());
    data.append('description', form.description);
    data.append('category', form.category);
    data.append('sermon_date', form.sermon_date);
    data.append('is_published', form.is_published ? '1' : '0');

    if (media) {
      data.append('media', media);
      data.append('media_type', form.media_type);
    }

    if (form.youtube_url.trim()) {
      data.append('youtube_url', form.youtube_url.trim());
    }

    try {
      setSaving(true);

      if (editingId) {
        await api.post(
          `/api/admin/sermons/${editingId}`,
          data
        );

        setSuccess('Sermon updated successfully.');
      } else {
        await api.post('/api/admin/sermons', data);

        setSuccess('Sermon added successfully.');
      }

      resetForm();
      await fetchSermons();
    } catch (err) {
      const validationErrors = err.response?.data?.errors;

      if (validationErrors) {
        setError(
          Object.values(validationErrors).flat().join(' ')
        );
      } else {
        setError(
          err.response?.data?.message ||
          'Something went wrong. Please try again.'
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Load a sermon into the form for editing
  const handleEdit = (sermon) => {
    setEditingId(sermon.id);

    setForm({
      title: sermon.title || '',
      description: sermon.description || '',
      category: sermon.category || 'Faith',
      media_type: sermon.media_type || '',
      youtube_url: sermon.youtube_url || '',
      sermon_date: sermon.sermon_date
        ? sermon.sermon_date.substring(0, 10)
        : '',
      is_published: Boolean(sermon.is_published),
    });

    setMedia(null);
    setError('');
    setSuccess('');

    const fileInput = document.getElementById('sermon-media');

    if (fileInput) {
      fileInput.value = '';
    }

    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Delete a sermon
  const handleDelete = async (sermon) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${sermon.title}"?`
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      await api.delete(`/api/admin/sermons/${sermon.id}`);

      setSuccess('Sermon deleted successfully.');

      if (editingId === sermon.id) {
        resetForm();
      }

      await fetchSermons();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete this sermon.'
      );
    }
  };

  // Identify sermon media type
  const getMediaLabel = (sermon) => {
    if (sermon.youtube_url) return 'YouTube';
    if (sermon.media_type === 'audio') return 'Audio';
    if (sermon.media_type === 'video') return 'Video';

    return 'No media';
  };

  return (
    <div className="manage-sermons-page">

      {/* PAGE HEADER */}
      <div className="manage-sermons-header">
        <div>
          <span className="manage-sermons-eyebrow">
            CONTENT MANAGEMENT
          </span>

          <h1>Sermons Management</h1>

          <p>
            Manage and publish sermons for the fellowship website.
          </p>
        </div>

        <div className="sermon-total">
          <strong>{sermons.length}</strong>
          <span>Total Sermons</span>
        </div>
      </div>

      {/* ALERT MESSAGES */}
      {error && (
        <div
          className="sermon-alert sermon-alert-error"
          role="alert"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          className="sermon-alert sermon-alert-success"
          role="status"
        >
          {success}
        </div>
      )}

      {/* ADD / EDIT SERMON FORM */}
      <section className="sermon-form-section">

        <div className="sermon-section-heading">
          <div>
            <h2>
              {editingId ? 'Edit Sermon' : 'Add New Sermon'}
            </h2>

            <p>
              Enter the sermon details and choose how the message
              will be shared.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              className="sermon-cancel-btn"
              onClick={resetForm}
            >
              Cancel Editing
            </button>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="sermon-management-form"
        >

          <div className="sermon-form-grid">

            {/* SERMON TITLE */}
            <div className="sermon-form-group">
              <label htmlFor="sermon-title">
                Sermon Title *
              </label>

              <input
                id="sermon-title"
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter sermon title"
                maxLength="150"
                required
              />
            </div>

            {/* CATEGORY */}
            <div className="sermon-form-group">
              <label htmlFor="sermon-category">
                Category *
              </label>

              <select
                id="sermon-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* SERMON DATE */}
            <div className="sermon-form-group">
              <label htmlFor="sermon-date">
                Sermon Date
              </label>

              <input
                id="sermon-date"
                type="date"
                name="sermon_date"
                value={form.sermon_date}
                onChange={handleChange}
              />
            </div>

            {/* DESCRIPTION */}
            <div className="sermon-form-group sermon-full-width">
              <label htmlFor="sermon-description">
                Description
              </label>

              <textarea
                id="sermon-description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Write a short description of the sermon..."
                rows="4"
              />
            </div>

            {/* MEDIA UPLOAD */}
            <div className="sermon-form-group sermon-full-width">
              <label htmlFor="sermon-media">
                Upload Audio or Video
              </label>

              <input
                id="sermon-media"
                type="file"
                accept=".mp3,.wav,.m4a,.mp4,.webm,audio/*,video/mp4,video/webm"
                onChange={handleMediaChange}
              />

              <small>
                Supported formats: MP3, WAV, M4A, MP4 and WEBM.
                Maximum file size: 100 MB.
              </small>

              {media && (
                <div className="selected-sermon-file">
                  Selected file: {media.name}
                </div>
              )}

              {editingId && !media && (
                <small>
                  Leave this empty to keep the existing uploaded media.
                </small>
              )}
            </div>

            {/* YOUTUBE LINK */}
            <div className="sermon-form-group sermon-full-width">
              <label htmlFor="sermon-youtube">
                YouTube Video Link
              </label>

              <input
                id="sermon-youtube"
                type="url"
                name="youtube_url"
                value={form.youtube_url}
                onChange={(e) => {
                  handleChange(e);

                  if (e.target.value.trim()) {
                    setMedia(null);

                    const fileInput =
                      document.getElementById('sermon-media');

                    if (fileInput) {
                      fileInput.value = '';
                    }
                  }
                }}
                placeholder="https://www.youtube.com/watch?v=..."
              />

              <small>
                Provide a YouTube link instead of uploading a file.
              </small>
            </div>

            {/* PUBLISH OPTION */}
            <div className="sermon-publish-option sermon-full-width">
              <label>
                <input
                  type="checkbox"
                  name="is_published"
                  checked={form.is_published}
                  onChange={handleChange}
                />

                <span>
                  Publish this sermon on the public website
                </span>
              </label>
            </div>

          </div>

          {/* FORM BUTTONS */}
          <div className="sermon-form-actions">

            <button
              type="submit"
              className="sermon-submit-btn"
              disabled={saving}
            >
              {saving
                ? 'Saving...'
                : editingId
                  ? 'Update Sermon'
                  : 'Add Sermon'}
            </button>

            <button
              type="button"
              className="sermon-reset-btn"
              onClick={resetForm}
            >
              Clear Form
            </button>

          </div>

        </form>
      </section>

      {/* SERMON LIST */}
      <section className="sermon-list-section">

        <div className="sermon-section-heading">
          <div>
            <h2>All Sermons</h2>

            <p>
              View and manage uploaded sermon content.
            </p>
          </div>

          <button
            type="button"
            className="sermon-refresh-btn"
            onClick={fetchSermons}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {loading ? (
          <div className="sermon-empty-state">
            Loading sermons...
          </div>
        ) : sermons.length === 0 ? (
          <div className="sermon-empty-state">
            <h3>No sermons found</h3>
            <p>
              Add your first sermon using the form above.
            </p>
          </div>
        ) : (

          <div className="sermon-admin-table-wrapper">

            <table className="sermon-admin-table">

              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Media</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {sermons.map((sermon) => (
                  <tr key={sermon.id}>

                    <td>
                      <strong>{sermon.title}</strong>

                      <small>
                        {sermon.description || 'No description'}
                      </small>
                    </td>

                    <td>{sermon.category}</td>

                    <td>
                      <span className="sermon-media-badge">
                        {getMediaLabel(sermon)}
                      </span>
                    </td>

                    <td>
                      {sermon.sermon_date
                        ? new Date(
                            `${sermon.sermon_date.substring(0, 10)}T00:00:00`
                          ).toLocaleDateString()
                        : 'Not specified'}
                    </td>

                    <td>
                      <span
                        className={
                          sermon.is_published
                            ? 'sermon-status published'
                            : 'sermon-status unpublished'
                        }
                      >
                        {sermon.is_published
                          ? 'Published'
                          : 'Unpublished'}
                      </span>
                    </td>

                    <td>
                      <div className="sermon-action-buttons">

                        <button
                          type="button"
                          className="sermon-edit-btn"
                          onClick={() => handleEdit(sermon)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="sermon-delete-btn"
                          onClick={() => handleDelete(sermon)}
                        >
                          Delete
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

    </div>
  );
};

export default ManageSermons;
