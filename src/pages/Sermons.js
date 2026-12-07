
import React, { useEffect, useState } from "react";
import {
  FaBookOpen,
  FaPlay,
  FaYoutube,
  FaArrowRight,
  FaPrayingHands,
  FaHeadphones,
  FaBible,
  FaQuoteLeft,
  FaRegClock,
  FaSpinner,
  FaExclamationCircle,
} from "react-icons/fa";
import api from "../services/api";
import "./Sermons.css";

const initialSermons = [
  {
    id: "initial-1",
    title: "Faith-Power That Moves Mountains",
    description:
      "Learn to trust God, stand firmly on His promises, and grow in faith through every season of life.",
    videoId: "",
    youtube_url: "",
    category: "Faith",
    accent: "gold",
  },
  {
    id: "initial-2",
    title: "Receiving the Promise and Power of the Spirit",
    description:
      "Explore the importance of spiritual growth, obedience to God's Word, and living a Spirit-led life.",
    videoId: "",
    youtube_url: "",
    category: "Christian Living",
    accent: "teal",
  },
  {
    id: "initial-3",
    title: "The Power of Prayer and Praise",
    description:
      "Be encouraged to build a consistent prayer life and worship God with a sincere and grateful heart.",
    videoId: "",
    youtube_url: "",
    category: "Prayer",
    accent: "blue",
  },
  {
    id: "initial-4",
    title: "Living by Faith in Trying Times",
    description:
      "Find encouragement in God's promises and learn to remain steadfast when life presents challenges.",
    videoId: "",
    youtube_url: "",
    category: "Encouragement",
    accent: "purple",
  },
];

const getYouTubeId = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.slice(1);
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      if (parsedUrl.pathname === "/watch") {
        return parsedUrl.searchParams.get("v") || "";
      }

      const embedMatch = parsedUrl.pathname.match(
        /\/(?:embed|live|shorts)\/([^/?]+)/
      );

      return embedMatch ? embedMatch[1] : "";
    }
  } catch {
    return "";
  }

  return "";
};

const getAccent = (category = "") => {
  const value = category.toLowerCase();

  if (value.includes("prayer")) return "blue";
  if (value.includes("christian")) return "teal";
  if (value.includes("encouragement")) return "purple";

  return "gold";
};

const getMediaUrl = (sermon) => {
  return sermon.media_url || sermon.media_path || "";
};

const SermonCard = ({ sermon }) => {
  const youtubeId =
    sermon.videoId || getYouTubeId(sermon.youtube_url);

  const hasVideo = Boolean(youtubeId);
  const mediaUrl = getMediaUrl(sermon);
  const mediaType = sermon.media_type;

  const hasUploadedMedia = Boolean(mediaUrl);

  const youtubeUrl = hasVideo
    ? `https://www.youtube.com/watch?v=${youtubeId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${sermon.title} Christian sermon`
      )}`;

  return (
    <article
      className={`sermon-card sermon-${sermon.accent || getAccent(sermon.category)}`}
    >
      <div className="sermon-video-area">
        {hasVideo ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}`}
            title={sermon.title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : hasUploadedMedia && mediaType === "video" ? (
          <video
            src={mediaUrl}
            controls
            preload="metadata"
            className="sermon-uploaded-video"
          >
            Your browser does not support video playback.
          </video>
        ) : hasUploadedMedia && mediaType === "audio" ? (
          <div className="sermon-audio-player">
            <div className="sermon-audio-icon">
              <FaHeadphones aria-hidden="true" />
            </div>

            <span>LISTEN TO SERMON</span>

            <h3>{sermon.title}</h3>

            <audio controls preload="metadata">
              <source src={mediaUrl} />
              Your browser does not support audio playback.
            </audio>
          </div>
        ) : (
          <div className="sermon-video-placeholder">
            <div className="sermon-placeholder-top">
              <FaBookOpen aria-hidden="true" />
              <span>SERMON COLLECTION</span>
            </div>

            <div className="sermon-placeholder-center">
              <div className="sermon-play-icon">
                <FaPlay aria-hidden="true" />
              </div>

              <span className="sermon-placeholder-label">
                GROW IN GOD'S WORD
              </span>

              <h3>{sermon.title}</h3>

              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sermon-watch-link"
              >
                <FaYoutube aria-hidden="true" />
                Find Sermon
              </a>
            </div>

            <div className="sermon-placeholder-bottom">
              <FaBible aria-hidden="true" />
              <span>Study • Reflect • Grow</span>
            </div>
          </div>
        )}
      </div>

      <div className="sermon-content">
        <div className="sermon-meta">
          <span className="sermon-category">
            {sermon.category}
          </span>

          <span className="sermon-duration">
            <FaRegClock aria-hidden="true" />
            Spiritual Growth
          </span>
        </div>

        <h3>{sermon.title}</h3>

        <p>{sermon.description}</p>

        <a
          href={
            hasVideo
              ? youtubeUrl
              : hasUploadedMedia
                ? mediaUrl
                : youtubeUrl
          }
          target="_blank"
          rel="noopener noreferrer"
          className="sermon-card-link"
        >
          {hasVideo
            ? "Watch Sermon"
            : hasUploadedMedia
              ? "Open Sermon"
              : "Explore Topic"}

          <FaArrowRight aria-hidden="true" />
        </a>
      </div>
    </article>
  );
};

const Sermons = () => {
  const [sermons, setSermons] = useState(initialSermons);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchSermons = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/api/sermons");

        const records = response.data?.sermons;

        if (!Array.isArray(records)) {
          throw new Error("Unexpected sermon response from server.");
        }

        if (!active) return;

        // Use database sermons when available.
        // Keep the original four cards if the database is empty.
        if (records.length > 0) {
          const formattedSermons = records.map((sermon) => ({
            ...sermon,
            accent: getAccent(sermon.category),
          }));

          setSermons(formattedSermons);
        } else {
          setSermons(initialSermons);
        }
      } catch (err) {
        console.error("Unable to load sermons:", err);

        if (active) {
          setSermons(initialSermons);
          setError(
            "We couldn't load the latest sermons. Showing our featured messages instead."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchSermons();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="dlcf-sermons-page">

      {/* Hero Section */}
      <section className="sermons-hero">
        <div
          className="sermons-hero-decoration"
          aria-hidden="true"
        />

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
            Discover biblical teachings that encourage your walk with
            God, deepen your understanding of Scripture, and inspire
            Christlike living every day.
          </p>

          <a
            href="#sermon-library"
            className="sermons-hero-btn"
          >
            Explore Sermons
            <FaArrowRight aria-hidden="true" />
          </a>

          <div className="sermons-hero-note">
            <FaBible aria-hidden="true" />
            <span>
              Study the Word. Grow in Grace. Live by Faith.
            </span>
          </div>
        </div>

        <div className="sermons-hero-quote">
          <FaQuoteLeft aria-hidden="true" />

          <p>
            Faith cometh by hearing, and hearing by the word of God.
          </p>

          <span>Romans 10:17</span>
        </div>
      </section>

      {/* Sermon Library */}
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
              Take time to listen, reflect on Scripture, and put God's
              Word into practice in your daily life.
            </p>

            <div className="sermons-heading-line" />
          </div>

          {loading && (
            <div className="sermons-loading">
              <FaSpinner className="sermons-spinner" />
              <p>Loading sermons...</p>
            </div>
          )}

          {error && (
            <div className="sermons-error">
              <FaExclamationCircle />
              <span>{error}</span>
            </div>
          )}

          <div className="sermon-grid">
            {sermons.map((sermon) => (
              <SermonCard
                key={sermon.id}
                sermon={sermon}
              />
            ))}
          </div>

          <div className="sermons-library-note">
            <div className="sermons-library-note-icon">
              <FaHeadphones aria-hidden="true" />
            </div>

            <div>
              <h3>Keep Growing in the Word</h3>

              <p>
                Listen, reflect on the message, and discover more
                biblical teachings to strengthen your faith.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Encouragement Section */}
      <section className="sermons-encouragement">
        <div className="container">
          <div className="sermons-encouragement-content">
            <div className="sermons-encouragement-icon">
              <FaPrayingHands aria-hidden="true" />
            </div>

            <span>HEAR THE WORD. LIVE THE WORD.</span>

            <h2>Let God's Word Shape Your Life</h2>

            <p>
              Listen with an open heart, study the Scriptures, and
              allow God's truth to guide your decisions, relationships,
              and service to Him.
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
