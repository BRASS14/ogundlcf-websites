
import React from "react";
import {
  FaUsers,
  FaHeart,
  FaArrowRight,
  FaAward,
} from "react-icons/fa";
import "./Gallery.css";

import Img1 from "../assets/ogundare-elizabeth.jpg";
import Img2 from "../assets/adisa-elizabeth.jpg";
import Img3 from "../assets/rejoice.jpg";
import Img4 from "../assets/tobi.jpg";
import Img5 from "../assets/patience.jpg";

const exCorpMembers = [
  {
    src: Img1,
    name: "Ogundare Elizabeth",
    role: "Sister Welfare Coordinator",
  },
  {
    src: Img2,
    name: "Adisa Elizabeth",
    role: "Follow-Up Leader",
  },
  {
    src: Img3,
    name: "Innocent Rejoice",
    role: "Media and Medical Team Member",
  },
  {
    src: Img4,
    name: "Solomon Tobi",
    role: "Assistant CFF Representative",
  },
  {
    src: Img5,
    name: "Yisa Patience",
    role: "Choir and Medical Team Member",
  },
];

const Gallery = () => {
  return (
    <main className="dlcf-gallery-page">
      <section className="gallery-hero">
        <div className="container gallery-hero-content">
          <span className="gallery-eyebrow">
            <FaHeart aria-hidden="true" /> SERVICE • FAITH • FELLOWSHIP
          </span>

          <h1>Celebrating Our Ex-Corpers</h1>

          <p>
            Honouring the people whose faithful service, leadership, and
            commitment have helped strengthen our fellowship. Their impact
            remains part of our story.
          </p>

          <a href="#ex-corpers" className="gallery-hero-btn">
            Meet Our Ex-Corpers <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="container gallery-section" id="ex-corpers">
        <div className="gallery-section-heading">
          <span className="gallery-section-label">OUR PEOPLE, OUR STORY</span>
          <h2>Meet Our Ex-Corpers</h2>
          <p>
            We appreciate every member who has contributed their time,
            gifts, and talents to the work of the fellowship.
          </p>
          <div className="gallery-heading-line" />
        </div>

        <div className="gallery-grid">
          {exCorpMembers.map((member) => (
            <article className="gallery-card" key={member.name}>
              <div className="gallery-image-wrap">
                <img
                  src={member.src}
                  alt={`Portrait of ${member.name}`}
                  className="gallery-img"
                  loading="lazy"
                />

                <span className="gallery-member-icon" aria-hidden="true">
                  <FaAward />
                </span>
              </div>

              <div className="gallery-caption">
                <span className="gallery-member-label">EX-CORPER</span>
                <h3>{member.name}</h3>
                <div className="gallery-role-divider" />
                <p>{member.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="gallery-appreciation">
          <div className="gallery-appreciation-icon">
            <FaUsers aria-hidden="true" />
          </div>

          <div>
            <h2>A Legacy of Faithful Service</h2>
            <p>
              We thank God for every life touched, every responsibility
              fulfilled, and every contribution made. May the lessons and
              memories of service continue to inspire others.
            </p>
          </div>
        </div>
      </section>

      <section className="gallery-cta">
        <div className="container gallery-cta-content">
          <div>
            <span>DEEPER LIFE CORPERS FELLOWSHIP</span>
            <h2>One Fellowship, One Purpose</h2>
            <p>
              Continue to grow in faith, serve with love, and make a
              meaningful difference wherever God places you.
            </p>
          </div>

          <a href="/contact" className="gallery-cta-btn">
            Get in Touch <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
};

export default Gallery;
