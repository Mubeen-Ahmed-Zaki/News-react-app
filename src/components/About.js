import React, { useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { FaRegNewspaper, FaBolt, FaShieldAlt, FaSearch } from "react-icons/fa";

const About = ({ setProgress }) => {

  useEffect(() => {
    if (setProgress) {
      setProgress(10);
      setTimeout(() => setProgress(55), 300);
      setTimeout(() => setProgress(100), 800);
    }
  }, []);

  return (
    <div className="about-wrapper">
      {/* HERO */}
      <section className="about-hero">
        <div className="hero-content container">
          <div className="hero-left">
            <h1 className="display-6 fw-bold mb-3">
              Stay Informed. Stay Ahead.
            </h1>
            <p className="lead mb-4">
              <strong>NewsJunction</strong> brings you fast, credible and personalized
              news — across politics, tech, sports, business, health and more.
            </p>

            {/* In-page progress bar */}
            <div className="mb-2 small fw-semibold opacity-75">Initializing experience…</div>
          </div>

          {/* Animated Illustration (pure CSS/SVG, no external image) */}
          <div className="hero-right">
            <div className="globe">
              <div className="orbit orbit-1"></div>
              <div className="orbit orbit-2"></div>
              <div className="orbit orbit-3"></div>
              <div className="satellite"></div>
            </div>
            <div className="floating-icon">
              <FaRegNewspaper size={60} />
            </div>
          </div>
        </div>
        <div className="hero-wave" />
      </section>

      {/* BODY */}
      <section className="container py-5">
        <Card className="shadow-lg border-0 rounded-4 about-card">
          <Card.Body className="p-4 p-md-5">
            <h2 className="fw-bold mb-3">About NewsJunction</h2>
            <p className=" fs-6 mb-4">
              We’re on a mission to deliver reliable, unbiased and real-time updates
              tailored to your interests. With features like dark mode, powerful
              search, infinite scroll, and country/date filters — your reading
              experience stays fast, focused and delightful.
            </p>

            <div className="row g-4">
              <div className="col-md-4">
                <div className="feature-tile">
                  <div className="feature-icon"><FaBolt size={22} /></div>
                  <h5 className="mb-1">Real-time Updates</h5>
                  <p className=" mb-0">
                    Fresh stories fetched with smart sorting & fast rendering.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="feature-tile">
                  <div className="feature-icon"><FaSearch size={22} /></div>
                  <h5 className="mb-1">Powerful Search</h5>
                  <p className=" mb-0">
                    Find exactly what you need with granular filters.
                  </p>
                </div>
              </div>

              <div className="col-md-4">
                <div className="feature-tile">
                  <div className="feature-icon"><FaShieldAlt size={22} /></div>
                  <h5 className="mb-1">Reliable Sources</h5>
                  <p className=" mb-0">
                    Credible content surfaced from trusted providers.
                  </p>
                </div>
              </div>
            </div>

            <hr className="my-4" />

            <h4 className="fw-semibold">Our Vision</h4>
            <p className="">
              To empower readers with knowledge and an effortless way to stay
              updated — anywhere, anytime.
            </p>

            <h4 className="fw-semibold mt-3">Why Choose Us?</h4>
            <ul className=" mb-0">
              <li>Wide range of categories & topics</li>
              <li>Sleek, responsive and accessible UI</li>
              <li>Dark mode for comfortable reading</li>
              <li>Infinite scroll & quick navigation</li>
            </ul>
          </Card.Body>
        </Card>
      </section>
    </div>
  );
};

export default About;
