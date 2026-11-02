
import React from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaYoutube,
  FaExternalLinkAlt,
  FaPlay,
  FaBroadcastTower,
} from "react-icons/fa";
import "./Livestream.css";

// Replace with the actual YouTube channel ID for your fellowship.
// Leave empty until you have confirmed the correct channel ID.
const YOUTUBE_CHANNEL_ID = "";

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@DeeperLifeBibleChurch";
const DCLM_WEBSITE_URL = "https://dclm.org";

const serviceSchedule = [
  {
    day: "Sunday",
    title: "Sunday Worship",
    time: "8:00 AM",
    type: "Worship Service",
  },
  {
    day: "Tuesday",
    title: "Bible Study",
    time: "6:00 PM",
    type: "Bible Study",
  },
  {
    day: "Thursday",
    title: "Revival Hour",
    time: "6:00 PM",
    type: "Revival Service",
  },
];

const Livestream = () => {
  const hasChannelId = YOUTUBE_CHANNEL_ID.trim().length > 0;

  const livestreamUrl = hasChannelId
    ? `https://www.youtube.com/embed/live_stream?channel=${YOUTUBE_CHANNEL_ID}`
    : "";

  return (
    <main className="dlcf-livestream-page">
      {/* Hero */}
      <section className="livestream-hero">
        <div className="container livestream-hero-content">
          <span className="livestream-eyebrow">
            <FaBroadcastTower aria-hidden="true" />
            DLCF OGUN CENTRAL
          </span>

          <h1>
            Worship With Us,
            <span> Wherever You Are</span>
          </h1>

          <p>
            Stay connected to the Word of God through our fellowship services.
            Join us for worship, biblical teaching, prayer, and spiritual growth.
          </p>

          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-hero-btn"
          >
            <FaYoutube aria-hidden="true" />
            Visit Our YouTube Channel
          </a>
        </div>
      </section>

      {/* Video player */}
      <section className="container livestream-main">
        <div className="livestream-section-heading">
          <span className="livestream-section-label">WATCH AND WORSHIP</span>
          <h2>Live Fellowship Broadcast</h2>
          <p>
            Join the broadcast here when a compatible livestream is available.
          </p>
        </div>

        <div className="livestream-player-card">
          <div className="livestream-player-topbar">
            <span className="livestream-player-brand">
              <FaYoutube aria-hidden="true" />
              DLCF Livestream
            </span>
            <span className="livestream-player-status">
              <span className="livestream-status-dot" />
              Broadcast
            </span>
          </div>

          {hasChannelId ? (
            <div className="livestream-video">
              <iframe
                src={livestreamUrl}
                title="Deeper Life Corpers Fellowship Ogun Central livestream"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="livestream-unavailable">
              <div className="livestream-play-icon">
                <FaPlay aria-hidden="true" />
              </div>

              <h3>Our Livestream Will Appear Here</h3>

              <p>
                The fellowship YouTube channel ID has not been configured yet.
                In the meantime, visit YouTube to check for available services
                and broadcasts.
              </p>

              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="livestream-watch-btn"
              >
                <FaYoutube aria-hidden="true" />
                Open YouTube
                <FaExternalLinkAlt aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="livestream-player-footer">
            <FaMapMarkerAlt aria-hidden="true" />
            Deeper Life Corpers Fellowship, Ogun Central
          </div>
        </div>

        {/* External links */}
        <div className="livestream-actions">
          <a
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-action-btn livestream-youtube-btn"
          >
            <FaYoutube aria-hidden="true" />
            Watch on YouTube
            <FaExternalLinkAlt aria-hidden="true" />
          </a>

          <a
            href={DCLM_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-action-btn livestream-website-btn"
          >
            <FaExternalLinkAlt aria-hidden="true" />
            Official DCLM Website
          </a>
        </div>
      </section>

      {/* Service schedule */}
      <section className="livestream-schedule-section">
        <div className="container">
          <div className="livestream-section-heading">
            <span className="livestream-section-label">
              PLAN YOUR PARTICIPATION
            </span>
            <h2>Service Schedule</h2>
            <p>
              Set aside time to worship, study the Scriptures, and grow in faith.
            </p>
          </div>

          <div className="livestream-schedule-grid">
            {serviceSchedule.map((service) => (
              <article className="livestream-schedule-card" key={service.day}>
                <div className="livestream-schedule-icon">
                  <FaCalendarAlt aria-hidden="true" />
                </div>

                <span className="livestream-service-type">
                  {service.type}
                </span>

                <h3>{service.title}</h3>

                <p className="livestream-service-day">{service.day}</p>

                <div className="livestream-service-time">
                  <FaClock aria-hidden="true" />
                  {service.time}
                </div>
              </article>
            ))}
          </div>

          <p className="livestream-schedule-note">
            Please confirm the service times with the fellowship leadership,
            as schedules may change.
          </p>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="livestream-cta">
        <div className="container livestream-cta-content">
          <div>
            <span>STAY CONNECTED</span>
            <h2>Keep Growing in the Word</h2>
            <p>
              Connect with our fellowship for programme announcements,
              service information, and opportunities to participate.
            </p>
          </div>

          <a href="/contact" className="livestream-contact-btn">
            Contact Us <FaExternalLinkAlt aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Livestream;
