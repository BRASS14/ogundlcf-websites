
import React, { useEffect, useState } from "react";
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaArrowRight,
    FaRegCalendarCheck,
    FaHistory,
} from "react-icons/fa";

import api from "../services/api";
import "./Events.css";

// Format event date
const formatEventDate = (date) => {
    if (!date) return "Date to be announced";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Date to be announced";
    }

    return parsedDate.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
};

// Format event date range
const formatEventDateRange = (startDate, endDate) => {
    if (!startDate) return "Date to be announced";

    if (!endDate || startDate === endDate) {
        return formatEventDate(startDate);
    }

    return `${formatEventDate(startDate)} â€“ ${formatEventDate(endDate)}`;
};

const Events = () => {
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [pastEvents, setPastEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch published events from Laravel
    useEffect(() => {
        let isMounted = true;

        const fetchEvents = async () => {
            try {
                const response = await api.get("/api/events");

                if (!isMounted) return;

                const events = response.data.events || [];

                setUpcomingEvents(
                    events.filter((event) => event.status === "upcoming")
                );

                setPastEvents(
                    events.filter((event) => event.status === "past")
                );

            } catch (err) {
                console.error("Events API Error:", err);

                if (isMounted) {
                    setError(
                        "Unable to load events at the moment. Please try again later."
                    );
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchEvents();

        return () => {
            isMounted = false;
        };
    }, []);

    // Event Card
    const EventCard = ({ event, isPast = false }) => (
        <article className={`event-card ${isPast ? "past" : ""}`}>

            <div className="event-flyer-wrap">

                {event.flyer_url ? (
                    <img
                        src={event.flyer_url}
                        alt={`${event.title} event flyer`}
                        className="event-flyer"
                        loading="lazy"
                    />
                ) : (
                    <div className="event-flyer-placeholder">
                        <FaCalendarAlt aria-hidden="true" />
                    </div>
                )}

                <span
                    className={`event-status ${
                        isPast ? "status-past" : "status-upcoming"
                    }`}
                >
                    {isPast ? "Past Event" : "Upcoming Event"}
                </span>

            </div>

            <div className="event-content">

                <h3 className="event-title">
                    {event.title}
                </h3>

                <p className="event-detail">
                    <FaCalendarAlt aria-hidden="true" />
                    <span>
                        <strong>Date</strong>
                        {formatEventDateRange(
                            event.event_date,
                            event.end_date
                        )}
                    </span>
                </p>

                <p className="event-detail">
                    <FaMapMarkerAlt aria-hidden="true" />
                    <span>
                        <strong>Location</strong>
                        {event.location}
                    </span>
                </p>

                <p className="event-description">
                    {event.description}
                </p>

            </div>

        </article>
    );

    return (
        <main className="dlcf-events-page">

            {/* Hero Section */}
            <section className="events-hero">
                <div className="container events-hero-content">

                    <span className="events-eyebrow">
                        DLCF OGUN CENTRAL
                    </span>

                    <h1>Fellowship Events</h1>

                    <p>
                        Growing in faith, building meaningful relationships,
                        and serving God together. Discover our fellowship
                        programmes and events.
                    </p>

                    <a href="#event-list" className="events-hero-btn">
                        Explore Events <FaArrowRight aria-hidden="true" />
                    </a>

                </div>
            </section>

            {/* Upcoming Events */}
            <section
                className="container events-section"
                id="event-list"
            >

                <div className="events-section-heading">
                    <div>

                        <span className="events-section-label">
                            BE PART OF IT
                        </span>

                        <h2>
                            <FaRegCalendarCheck aria-hidden="true" />
                            Upcoming Events
                        </h2>

                        <p>
                            Keep an eye on this page for our next
                            fellowship programmes.
                        </p>

                    </div>
                </div>

                {loading ? (
                    <div className="events-empty-state">
                        <p>Loading events...</p>
                    </div>
                ) : error ? (
                    <div className="events-empty-state">
                        <FaCalendarAlt aria-hidden="true" />
                        <h3>Unable to Load Events</h3>
                        <p>{error}</p>
                    </div>
                ) : upcomingEvents.length > 0 ? (
                    <div className="event-list">

                        {upcomingEvents.map((event) => (
                            <EventCard
                                key={event.id}
                                event={event}
                            />
                        ))}

                    </div>
                ) : (
                    <div className="events-empty-state">

                        <FaCalendarAlt aria-hidden="true" />

                        <h3>No Upcoming Events Listed</h3>

                        <p>
                            There are currently no upcoming events
                            published. Please check back soon for
                            announcements about our next programme.
                        </p>

                    </div>
                )}

            </section>

            {/* Past Events */}
            <section className="past-events-section">

                <div className="container events-section">

                    <div className="events-section-heading">
                        <div>

                            <span className="events-section-label">
                                MEMORIES & TESTIMONIES
                            </span>

                            <h2>
                                <FaHistory aria-hidden="true" />
                                Past Events
                            </h2>

                            <p>
                                Looking back at the programmes that
                                brought our fellowship together.
                            </p>

                        </div>
                    </div>

                    {loading ? (
                        <div className="events-empty-state">
                            <p>Loading past events...</p>
                        </div>
                    ) : error ? null : pastEvents.length > 0 ? (
                        <div className="event-list">

                            {pastEvents.map((event) => (
                                <EventCard
                                    key={event.id}
                                    event={event}
                                    isPast
                                />
                            ))}

                        </div>
                    ) : (
                        <div className="events-empty-state">

                            <FaHistory aria-hidden="true" />

                            <h3>No Past Events Available</h3>

                            <p>
                                Previous fellowship programmes
                                will appear here.
                            </p>

                        </div>
                    )}

                </div>

            </section>

            {/* Contact Section */}
            <section className="events-cta">

                <div className="container events-cta-content">

                    <div>
                        <h2>
                            Stay Connected With Our Fellowship
                        </h2>

                        <p>
                            Get in touch with us for information about
                            upcoming programmes and fellowship activities.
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
