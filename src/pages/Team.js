
import React from "react";
import {
  FaUsers,
  FaHeart,
  FaArrowRight,
  FaHandsHelping,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Team.css";

import RetreatImg from "../assets/retreat.jpg";
import WorshipImg from "../assets/worship.jpg";
import BibleStudyImg from "../assets/bibleStudy.jpg";

const teamMembers = [
  {
    id: 1,
    name: "Brother Samuel Adeyemi",
    role: "Ogun Central Coordinator",
    img: RetreatImg,
    description:
      "Providing leadership and guidance to support the spiritual growth and unity of the fellowship.",
    accent: "gold",
  },
  {
    id: 2,
    name: "Sister Mary Okon",
    role: "Bible Study Leader",
    img: WorshipImg,
    description:
      "Encouraging members to study the Scriptures, grow in understanding, and apply God's Word.",
    accent: "teal",
  },
  {
    id: 3,
    name: "Brother David Johnson",
    role: "Prayer Secretary",
    img: BibleStudyImg,
    description:
      "Supporting the prayer life of the fellowship and encouraging members to remain steadfast in prayer.",
    accent: "blue",
  },
];

const Team = () => {
  return (
    <main className="dlcf-team-page">
      {/* Hero */}
      <section className="team-hero">
        <div className="container team-hero-content">
          <span className="team-eyebrow">
            <FaUsers aria-hidden="true" />
            SERVING WITH FAITH AND PURPOSE
          </span>

          <h1>
            Meet Our
            <span> Fellowship Leaders</span>
          </h1>

          <p>
            Get to know the leaders who serve our fellowship with dedication,
            encourage spiritual growth, and help build a community grounded in
            God's Word.
          </p>

          <a href="#leadership-team" className="team-hero-btn">
            Meet the Team <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Leadership profiles */}
      <section className="container team-section" id="leadership-team">
        <div className="team-section-heading">
          <span className="team-section-label">OUR LEADERSHIP</span>
          <h2>Dedicated to Serving God's People</h2>
          <p>
            We appreciate those who give their time and gifts to strengthen
            fellowship, nurture faith, and support members throughout their
            service year.
          </p>
          <div className="team-heading-line" />
        </div>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <article
              className={`team-card team-accent-${member.accent}`}
              key={member.id}
            >
              <div className="team-image-wrap">
                <img
                  src={member.img}
                  alt={`Portrait representing ${member.name}`}
                  className="team-img"
                  loading="lazy"
                />

                <span className="team-member-number">
                  {String(member.id).padStart(2, "0")}
                </span>
              </div>

              <div className="team-card-content">
                <span className="team-role-label">FELLOWSHIP LEADERSHIP</span>
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <div className="team-card-divider" />
                <p className="team-description">{member.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Leadership values */}
      <section className="team-values-section">
        <div className="container team-values-content">
          <div className="team-values-icon">
            <FaHandsHelping aria-hidden="true" />
          </div>

          <span className="team-section-label">OUR SHARED COMMITMENT</span>
          <h2>Leadership Through Service</h2>

          <p>
            True leadership is expressed through humility, faithfulness, love,
            and a willingness to serve others. Together, we seek to build a
            fellowship where every member can grow spiritually and fulfil
            their God-given purpose.
          </p>

          <div className="team-values-verse">
            “By love serve one another.”
            <strong>Galatians 5:13</strong>
          </div>

          <Link to="/contact" className="team-contact-btn">
            Contact the Fellowship <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Team;
