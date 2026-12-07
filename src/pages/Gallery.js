import React, { useEffect, useMemo, useState } from "react";
import api from "../services/api";
import "./Gallery.css";

const CATEGORIES = [
  "Sunday Worship Service",
  "Special Programs",
  "Sendforth",
  "Ordination",
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [pictures, setPictures] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    if (!selectedCategory) return;

    let cancelled = false;
    const loadPictures = async () => {
      setLoading(true);
      setError("");
      setPictures([]);
      try {
        const response = await api.get("/api/gallery", {
          params: { category: selectedCategory },
        });
        if (!cancelled) {
          setPictures(response.data?.pictures || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
              "Unable to load pictures. Please try again."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadPictures();
    return () => {
      cancelled = true;
    };
  }, [selectedCategory]);

  const groupedPictures = useMemo(() => {
    return pictures.reduce((groups, picture) => {
      const key = picture.event_date || "Other dates";
      groups[key] = groups[key] || [];
      groups[key].push(picture);
      return groups;
    }, {});
  }, [pictures]);

  const formatDate = (value) => {
    if (!value || value === "Other dates") return value;
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleDateString(undefined, {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
  };

  return (
    <main className="dlcf-gallery">
      <header className="gallery-heading">
        <p className="gallery-eyebrow">DLCF OGUN CENTRAL</p>
        <h1>Our Gallery</h1>
        <p>Explore moments from our worship services and special events.</p>
      </header>

      {!selectedCategory ? (
        <section className="gallery-categories" aria-label="Gallery categories">
          {CATEGORIES.map((category) => (
            <button
              className="gallery-category-card"
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
            >
              <span className="gallery-category-icon" aria-hidden="true">
                {category === "Sunday Worship Service"
                  ? "✦"
                  : category === "Special Programs"
                  ? "◇"
                  : category === "Sendforth"
                  ? "➜"
                  : "✧"}
              </span>
              <span className="gallery-category-name">{category}</span>
              <span className="gallery-category-action">View pictures →</span>
            </button>
          ))}
        </section>
      ) : (
        <section className="gallery-category-view">
          <div className="gallery-category-toolbar">
            <button
              type="button"
              className="gallery-back-button"
              onClick={() => {
                setSelectedCategory(null);
                setPictures([]);
                setError("");
              }}
            >
              ← All categories
            </button>
            <h2>{selectedCategory}</h2>
            <p>{pictures.length} picture{pictures.length === 1 ? "" : "s"}</p>
          </div>

          {loading && <p className="gallery-message">Loading pictures...</p>}
          {error && <p className="gallery-error" role="alert">{error}</p>}
          {!loading && !error && pictures.length === 0 && (
            <p className="gallery-message">
              There are no published pictures in this category yet.
            </p>
          )}

          {!loading &&
            Object.entries(groupedPictures).map(([date, items]) => (
              <section className="gallery-date-group" key={date}>
                <h3>{formatDate(date)}</h3>
                <div className="gallery-photo-grid">
                  {items.map((picture) => (
                    <button
                      type="button"
                      className="gallery-photo-card"
                      key={picture.id}
                      onClick={() => setActiveImage(picture)}
                      aria-label={`View ${picture.title || "gallery picture"}`}
                    >
                      <img
                        src={picture.image_url}
                        alt={picture.title || selectedCategory}
                        loading="lazy"
                      />
                      {picture.title && <span>{picture.title}</span>}
                    </button>
                  ))}
                </div>
              </section>
            ))}
        </section>
      )}

      {activeImage && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Picture preview"
          onClick={() => setActiveImage(null)}
        >
          <button
            className="gallery-lightbox-close"
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close picture"
          >
            ×
          </button>
          <div className="gallery-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={activeImage.image_url}
              alt={activeImage.title || selectedCategory || "Gallery picture"}
            />
            {activeImage.title && <h3>{activeImage.title}</h3>}
            {activeImage.description && <p>{activeImage.description}</p>}
            {activeImage.event_date && <small>{formatDate(activeImage.event_date)}</small>}
          </div>
        </div>
      )}
    </main>
  );
}
