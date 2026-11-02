
import React from "react";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
  FaRegCalendarCheck,
  FaHistory,
} from "react-icons/fa";
import "./Events.css";

import ChristophiliaFlyer from "../assets/christophilia.jpg";
import OpenHeavenFlyer from "../assets/open-heaven.jpg";

const VENUE =
  "Deeper Life Campground, Beside Sam Ewang, Leme, Abeokuta, Ogun State";

const Events = () => {
  const upcomingEvents = [];

  const pastEvents = [
    {
      id: 1,
      title: "Christophilia",
      date: "October 7–11, 2026",
      location: VENUE,
      description:
        "A week of spiritual growth, worship, fellowship, inspiring sessions, and opportunities to grow together in Christ.",
      flyer: ChristophiliaFlyer,
    },
    {
      id: 2,
      title: "Open Heaven",
      date: "July 31, 2026",
      location: VENUE,
      description:
        "An uplifting service focused on seeking God, spiritual renewal, and experiencing His blessings.",
      flyer: OpenHeavenFlyer,
    },
  ];

  const EventCard = ({ event, isPast = false }) => (
    <article className={`event-card ${isPast ? "past" : ""}`}>
      <div className="event-flyer-wrap">
        <img
          src={event.flyer}
          alt={`${event.title} event flyer`}
          className="event-flyer"
          loading="lazy"
        />
        <span className={`event-status ${isPast ? "status-past" : "status-upcoming"}`}>
          {isPast ? "Past Event" : "Upcoming Event"}
        </span>
      </div>

      <div className="event-content">
        <h3 className="event-title">{event.title}</h3>

        <p className="event-detail">
          <FaCalendarAlt aria-hidden="true" />
          <span>
            <strong>Date</strong>
            {event.date}
          </span>
        </p>

        <p className="event-detail">
          <FaMapMarkerAlt aria-hidden="true" />
          <span>
            <strong>Location</strong>
            {event.location}
          </span>
        </p>

        <p className="event-description">{event.description}</p>
      </div>
    </article>
  );

  return (
    <main className="dlcf-events-page">
      <section className="events-hero">
        <div className="container events-hero-content">
          <span className="events-eyebrow">DLCF OGUN CENTRAL</span>
          <h1>Fellowship Events</h1>
          <p>
            Growing in faith, building meaningful relationships, and serving
            God together. Discover our fellowship programmes and events.
          </p>
          <a href="#event-list" className="events-hero-btn">
            Explore Events <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="container events-section" id="event-list">
        <div className="events-section-heading">
          <div>
            <span className="events-section-label">BE PART OF IT</span>
            <h2>
              <FaRegCalendarCheck aria-hidden="true" /> Upcoming Events
            </h2>
            <p>
              Keep an eye on this page for our next fellowship programmes.
            </p>
          </div>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="event-list">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="events-empty-state">
            <FaCalendarAlt aria-hidden="true" />
            <h3>No Upcoming Events Listed</h3>
            <p>
              There are currently no upcoming events published. Please check
              back soon for announcements about our next programme.
            </p>
          </div>
        )}
      </section>

      <section className="past-events-section">
        <div className="container events-section">
          <div className="events-section-heading">
            <div>
              <span className="events-section-label">MEMORIES & TESTIMONIES</span>
              <h2>
                <FaHistory aria-hidden="true" /> Past Events
              </h2>
              <p>
                Looking back at the programmes that brought our fellowship
                together.
              </p>
            </div>
          </div>

          <div className="event-list">
            {pastEvents.map((event) => (
              <EventCard key={event.id} event={event} isPast />
            ))}
          </div>
        </div>
      </section>

      <section className="events-cta">
        <div className="container events-cta-content">
          <div>
            <h2>Stay Connected With Our Fellowship</h2>
            <p>
              Get in touch with us for information about upcoming programmes
              and fellowship activities.
            </p>
          </div>
          <a href="/contact" className="events-cta-btn">
            Contact Us <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Events;
