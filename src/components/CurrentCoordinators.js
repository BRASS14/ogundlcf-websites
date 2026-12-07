
import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./CurrentCoordinators.css";

const POSITIONS = [
  "General Coordinator",
  "Sister Welfare Coordinator"
];

export default function CurrentCoordinators() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    api.get("/api/executives")
      .then(({ data }) => {
        if (active) {
          setRecords(
            Array.isArray(data.executives)
              ? data.executives
              : []
          );
        }
      })
      .catch(() => {
        if (active) {
          setError("Unable to load current coordinators.");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const validYears = records
    .map(item => Number(item.year))
    .filter(Number.isFinite);

  const latestYear = validYears.length
    ? Math.max(...validYears)
    : null;

  if (loading) {
    return (
      <p className="current-coordinators__message">
        Loading coordinators...
      </p>
    );
  }

  if (error) {
    return (
      <p className="current-coordinators__message current-coordinators__message--error">
        {error}
      </p>
    );
  }

  if (latestYear === null) return null;

  return (
    <section
      className="current-coordinators"
      aria-labelledby="current-coordinators-title"
    >
      <header className="current-coordinators__header">
        <span>FELLOWSHIP LEADERSHIP</span>

        <h2 id="current-coordinators-title">
          Current Coordinators
        </h2>

        <h3>{latestYear}</h3>
      </header>

      <div className="current-coordinators__grid">
        {POSITIONS.map(position => {
          const person = records.find(item =>
            Number(item.year) === latestYear &&
            item.position === position
          );

          return (
            <article
              className="current-coordinators__card"
              key={position}
            >
              {person?.photo_url ? (
                <img
                  src={person.photo_url}
                  alt={person.name}
                />
              ) : (
                <div className="current-coordinators__placeholder">
                  No picture
                </div>
              )}

              <h4>
                {person?.name || "Not yet appointed"}
              </h4>

              <p>{position}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
