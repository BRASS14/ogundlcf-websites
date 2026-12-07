import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaPlay,
  FaBroadcastTower,
  FaExclamationCircle,
} from "react-icons/fa";
import api from "../services/api";
import "./Livestream.css";

const DCLM_WEBCAST_URL = "https://webcast.dclm.org";
const DCLM_WEBSITE_URL = "https://dclm.org";

const serviceSchedule = [
  {
    day: "Sunday",
    title: "Sunday Worship Service",
    time: "7:30 AM",
    type: "Worship Service",
  },
  {
    day: "Monday",
    title: "Monday Bible Study",
    time: "5:30 PM",
    type: "Bible Study",
  },
  {
    day: "Thursday",
    title: "Revival Hour",
    time: "5:30 PM",
    type: "Revival Service",
  },
];

/**
 * Convert supported YouTube and Vimeo links into secure embed URLs.
 */
const getEmbedUrl = (videoUrl) => {
    if (!videoUrl || typeof videoUrl !== "string") return null;

    try {
        const url = new URL(videoUrl.trim());
        const host = url.hostname.toLowerCase().replace(/^www\./, "");

        if (url.protocol !== "https:") return null;

        // YouTube short links
        if (host === "youtu.be") {
            const videoId = url.pathname.split("/").filter(Boolean)[0];

            return videoId
                ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
                : null;
        }

        // YouTube standard, mobile and privacy-enhanced links
        if (
            host === "youtube.com" ||
            host === "m.youtube.com" ||
            host === "youtube-nocookie.com"
        ) {
            let videoId = null;

            if (url.pathname === "/watch") {
                videoId = url.searchParams.get("v");
            } else {
                const match = url.pathname.match(/^\/(live|shorts|embed)\/([^/?]+)/);
                videoId = match ? match[2] : null;
            }

            return videoId
                ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`
                : null;
        }

        // Vimeo standard and player links
        if (host === "vimeo.com" || host === "player.vimeo.com") {
            const segments = url.pathname.split("/").filter(Boolean);

            const videoId = [...segments]
                .reverse()
                .find((segment) => /^\d+$/.test(segment));

            if (!videoId) return null;

            const privateHash = url.searchParams.get("h");

            return `https://player.vimeo.com/video/${videoId}${
                privateHash ? `?h=${encodeURIComponent(privateHash)}` : ""
            }`;
        }

        return null;
    } catch {
        return null;
    }
};

/**
 * Display a broadcast only when its video URL can be embedded.
 */
const LivestreamPlayer = ({ item, featured = false }) => {
    const embedUrl = getEmbedUrl(item?.video_url);
    const title = item?.title || "DLCF Fellowship Broadcast";

    if (!embedUrl) return null;

    return (
        <article
            className={`livestream-broadcast-card${featured ? " is-featured" : ""}`}
        >
            <div className="livestream-player-topbar">
                <span className="livestream-player-brand">
                    <FaBroadcastTower aria-hidden="true" />
                    <span>{title}</span>
                </span>

                <span className="livestream-player-status">
                    <span className="livestream-status-dot" />
                    Available
                </span>
            </div>

            <div className="livestream-video-frame">
                <iframe
                    src={embedUrl}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                />
            </div>

            {item.description && (
                <div className="livestream-broadcast-description">
                    {item.description}
                </div>
            )}

            <div className="livestream-player-footer">
                <FaMapMarkerAlt aria-hidden="true" />
                Deeper Life Corpers Fellowship, Ogun State Central
            </div>
        </article>
    );
};
const Livestream = () => {
  const [livestreams, setLivestreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchLivestreams = async () => {
      setLoading(true);
      setLoadError(false);

      try {
        const response = await api.get("/api/livestream");
        const data = response?.data;

        const records = Array.isArray(data)
          ? data
          : Array.isArray(data?.livestreams)
            ? data.livestreams
            : [];

        if (isMounted) setLivestreams(records);
      } catch (error) {
        console.error("Unable to load livestreams:", error);

        if (isMounted) {
          setLivestreams([]);
          setLoadError(true);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchLivestreams();

    return () => {
      isMounted = false;
    };
  }, []);

  const activeLivestreams = livestreams.filter(
    (item) => item?.is_active && getEmbedUrl(item?.video_url)
  );

  const featuredLivestream = activeLivestreams[0] || null;
  const otherLivestreams = activeLivestreams.slice(1);

  return (
    <main className="dlcf-livestream-page">
      <section className="livestream-hero">
        <div className="container livestream-hero-content">
          <span className="livestream-eyebrow">
            <FaBroadcastTower aria-hidden="true" />
            DLCF OGUN STATE CENTRAL
          </span>

          <h1>
            Worship With Us,
            <span> Wherever You Are</span>
          </h1>

          <p>
            Stay connected to the Word of God through our fellowship services.
            Join us for worship, biblical teaching, prayer, and spiritual
            growth wherever you are.
          </p>

          <a
            href={DCLM_WEBCAST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-hero-btn"
          >
            <FaBroadcastTower aria-hidden="true" />
            Watch DCLM Live Webcast
            <FaExternalLinkAlt aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="container livestream-main">
        <div className="livestream-section-heading">
          <span className="livestream-section-label">WATCH AND WORSHIP</span>
          <h2>Fellowship Broadcasts</h2>

          <p>
            Watch available messages and broadcasts from Deeper Life Corpers
            Fellowship, Ogun State Central.
          </p>
        </div>

        {loading ? (
          <div className="livestream-state-card" role="status">
            <span className="livestream-loader" />
            <h3>Loading broadcasts</h3>
            <p>Please wait while we retrieve the available videos.</p>
          </div>
        ) : loadError ? (
          <div className="livestream-state-card" role="alert">
            <div className="livestream-state-icon">
              <FaExclamationCircle aria-hidden="true" />
            </div>

            <h3>Unable to load broadcasts</h3>

            <p>
              We could not retrieve the fellowship broadcasts at the moment.
              Please try again later or visit the official DCLM webcast.
            </p>

            <a
              href={DCLM_WEBCAST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="livestream-watch-btn"
            >
              Visit DCLM Webcast <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>
        ) : featuredLivestream ? (
          <>
            <LivestreamPlayer item={featuredLivestream} featured />

            {otherLivestreams.length > 0 && (
              <section className="livestream-additional-section">
                <div className="livestream-section-heading">
                  <span className="livestream-section-label">
                    MORE FROM OUR FELLOWSHIP
                  </span>

                  <h2>More Broadcasts</h2>

                  <p>
                    Explore other videos made available by the fellowship.
                  </p>
                </div>

                <div className="livestream-additional-grid">
                  {otherLivestreams.map((item, index) => (
                    <LivestreamPlayer
                      item={item}
                      key={item.id ?? `${item.video_url}-${index}`}
                    />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="livestream-state-card">
            <div className="livestream-state-icon">
              <FaPlay aria-hidden="true" />
            </div>

            <h3>No Fellowship Broadcast Available</h3>

            <p>
              There are no fellowship videos available at the moment. You can
              visit the official DCLM webcast to watch available services.
            </p>

            <a
              href={DCLM_WEBCAST_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="livestream-watch-btn"
            >
              <FaBroadcastTower aria-hidden="true" />
              Open DCLM Webcast
              <FaExternalLinkAlt aria-hidden="true" />
            </a>
          </div>
        )}

        <div className="livestream-actions">
          <a
            href={DCLM_WEBCAST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="livestream-action-btn livestream-youtube-btn"
          >
            <FaBroadcastTower aria-hidden="true" />
            Watch DCLM Webcast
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

      <section className="livestream-schedule-section">
        <div className="container">
          <div className="livestream-section-heading">
            <span className="livestream-section-label">
              PLAN YOUR PARTICIPATION
            </span>

            <h2>Service Schedule</h2>

            <p>
              Set aside time to worship, study the Scriptures, and grow in
              faith.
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
            Please confirm service times with the fellowship leadership, as
            schedules may change.
          </p>
        </div>
      </section>

      <section className="livestream-cta">
        <div className="container livestream-cta-content">
          <div>
            <span>STAY CONNECTED</span>

            <h2>Keep Growing in the Word</h2>

            <p>
              Connect with our fellowship for programme announcements, service
              information, and opportunities to participate.
            </p>
          </div>

          <Link to="/contact" className="livestream-contact-btn">
            Contact Us <FaExternalLinkAlt aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Livestream;