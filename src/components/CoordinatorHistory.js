
import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./CoordinatorHistory.css";

const POSITIONS = [
  {
    value: "General Coordinator",
    title: "Past General Coordinators"
  },
  {
    value: "Sister Welfare Coordinator",
    title: "Past Sister Welfare Coordinators"
  }
];

export default function CoordinatorHistory() {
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
          setError("Unable to load coordinator history.");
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

  const years = [
    ...new Set(
      records
        .map(item => Number(item.year))
        .filter(Number.isFinite)
    )
  ]
    .sort((a, b) => b - a)
    .slice(1, 6);

  if (loading) {
    return (
      <p className="coordinator-history__message">
        Loading coordinator history...
      </p>
    );
  }

  if (error) {
    return (
      <p className="coordinator-history__message coordinator-history__message--error">
        {error}
      </p>
    );
  }

  return (
    <section
      className="coordinator-history"
      aria-labelledby="coordinator-history-title"
    >
      <header className="coordinator-history__header">
        <span className="coordinator-history__eyebrow">
          OUR LEGACY
        </span>

        <h2 id="coordinator-history-title">
          Past Fellowship Coordinators
        </h2>

        <p>
          Recognising those who have served through the years.
        </p>
      </header>

      <div className="coordinator-history__grid">
        {POSITIONS.map(position => (
          <section
            className="coordinator-history__column"
            key={position.value}
          >
            <h3>{position.title}</h3>

            {years.length === 0 && (
              <p className="coordinator-history__empty">
                No previous coordinator records available.
              </p>
            )}

            {years.map(year => {
              const person = records.find(item =>
                Number(item.year) === year &&
                item.position === position.value
              );

              return (
                <article
                  className="coordinator-history__card"
                  key={year}
                >
                  <h4>{year}</h4>

                  {person ? (
                    <>
                      {person.photo_url ? (
                        <img
                          className="coordinator-history__photo"
                          src={person.photo_url}
                          alt={person.name}
                        />
                      ) : (
                        <div className="coordinator-history__photo-placeholder">
                          No picture
                        </div>
                      )}

                      <h5>{person.name}</h5>
                    </>
                  ) : (
                    <p className="coordinator-history__empty">
                      No record available
                    </p>
                  )}

                  <p className="coordinator-history__position">
                    {position.value}
                  </p>
                </article>
              );
            })}
          </section>
        ))}
      </div>
    </section>
  );
}
