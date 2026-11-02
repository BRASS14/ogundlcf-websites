
import React from "react";
import {
  FaBookOpen,
  FaPlay,
  FaYoutube,
  FaArrowRight,
  FaPrayingHands,
  FaHeadphones,
  FaBible,
} from "react-icons/fa";
import "./Sermons.css";

const sermons = [
  {
    id: 1,
    title: "Faith-Power That Moves Mountains",
    description:
      "Learn to trust God, stand firmly on His promises, and grow in faith through every season of life.",
    videoId: "",
    category: "Faith",
    accent: "gold",
  },
  {
    id: 2,
    title: "Receiving the Promise and Power of the Spirit",
    description:
      "Explore the importance of spiritual growth, obedience to God's Word, and living a Spirit-led life.",
    videoId: "",
    category: "Christian Living",
    accent: "teal",
  },
  {
    id: 3,
    title: "The Power of Prayer and Praise",
    description:
      "Be encouraged to build a consistent prayer life and worship God with a sincere and grateful heart.",
    videoId: "",
    category: "Prayer",
    accent: "blue",
  },
  {
    id: 4,
    title: "Living by Faith in Trying Times",
    description:
      "Find encouragement in God's promises and learn to remain steadfast when life presents challenges.",
    videoId: "",
    category: "Encouragement",
    accent: "gold",
  },
];

const SermonCard = ({ sermon }) => {
  const hasVideo = Boolean(sermon.videoId.trim());

  const youtubeUrl = hasVideo
    ? `https://www.youtube.com/watch?v=${sermon.videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${sermon.title} Christian sermon`
      )}`;

  return (
    <article className={`sermon-card sermon-${sermon.accent}`}>
      <div className="sermon-video-area">
        {hasVideo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${sermon.videoId}`}
            title={sermon.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <div className="sermon-video-placeholder">
            <div className="sermon-play-icon">
              <FaPlay aria-hidden="true" />
            </div>

            <span className="sermon-placeholder-label">
              SERMON COLLECTION
            </span>

            <h3>{sermon.title}</h3>

            <a
              href={youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sermon-watch-link"
              aria-label={`Search YouTube for ${sermon.title}`}
            >
              <FaYoutube aria-hidden="true" />
              Find Sermon
            </a>
          </div>
        )}
      </div>

      <div className="sermon-content">
        <span className="sermon-category">{sermon.category}</span>

        <h3>{sermon.title}</h3>

        <p>{sermon.description}</p>

        <a
          href={youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sermon-card-link"
        >
          {hasVideo ? "Watch Sermon" : "Explore Topic"}
          <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

const Sermons = () => {
  return (
    <main className="dlcf-sermons-page">
      {/* Hero */}
      <section className="sermons-hero">
        <div className="sermons-hero-decoration" aria-hidden="true" />

        <div className="container sermons-hero-content">
          <span className="sermons-eyebrow">
            <FaBookOpen aria-hidden="true" />
            GROWING THROUGH GOD'S WORD
          </span>

          <h1>
            Messages That
            <span> Strengthen Your Faith</span>
          </h1>

          <p>
            Discover biblical teachings that encourage your walk with God,
            deepen your understanding of Scripture, and inspire Christlike
            living every day.
          </p>

          <a href="#sermon-library" className="sermons-hero-btn">
            Explore Sermons
            <FaArrowRight aria-hidden="true" />
          </a>

          <div className="sermons-hero-note">
            <FaBible aria-hidden="true" />
            <span>Study the Word. Grow in Grace. Live by Faith.</span>
          </div>
        </div>
      </section>

      {/* Sermon library */}
      <section
        className="sermons-section"
        id="sermon-library"
      >
        <div className="container">
          <div className="sermons-section-heading">
            <span className="sermons-section-label">
              OUR SERMON LIBRARY
            </span>

            <h2>Messages for Your Spiritual Growth</h2>

            <p>
              Take time to listen, reflect on Scripture, and put God's Word
              into practice in your daily life.
            </p>

            <div className="sermons-heading-line" />
          </div>

          <div className="sermon-grid">
            {sermons.map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>

          <div className="sermons-library-note">
            <FaHeadphones aria-hidden="true" />
            <p>
              Looking for a particular message? Use the sermon links to search
              for related teachings on YouTube.
            </p>
          </div>
        </div>
      </section>

      {/* Encouragement */}
      <section className="sermons-encouragement">
        <div className="container">
          <div className="sermons-encouragement-content">
            <div className="sermons-encouragement-icon">
              <FaPrayingHands aria-hidden="true" />
            </div>

            <span>HEAR THE WORD. LIVE THE WORD.</span>

            <h2>Let God's Word Shape Your Life</h2>

            <p>
              Listen with an open heart, study the Scriptures, and allow God's
              truth to guide your decisions, relationships, and service to Him.
            </p>

            <a
              href="https://dclm.org"
              target="_blank"
              rel="noopener noreferrer"
              className="sermons-official-btn"
            >
              Visit the Official DCLM Website
              <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Sermons;
