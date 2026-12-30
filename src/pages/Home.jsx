import ScrollReveal from "../components/ScrollReveal";
import { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import "../App.css";

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Residential", "Commercial", "Interior", "Healthcare"];

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (project) => project.type === activeFilter
        );

  return (
    <section className="projects" id="work">
      <ScrollReveal>
        <div className="portfolio-heading">
          <div>
            <p className="eyebrow">02 / SELECTED WORK</p>
            <h2>Spaces & Stories.</h2>
          </div>

          <p>Architecture with purpose and character.</p>
        </div>
      </ScrollReveal>

      <div className="portfolio-filters">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={activeFilter === filter ? "selected" : ""}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="portfolio-grid">
        {visibleProjects.map((project) => (
          <ScrollReveal key={project.number}>
            <Link
              to={`/projects/${project.number}`}
              className="portfolio-card"
            >
              <div className="portfolio-image">
                <img
                  src={project.image}
                  alt={project.name}
                />

                <span className="project-number">
                  {project.number}
                </span>
              </div>

              <div className="portfolio-info">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.location}</p>
                </div>

                <span>{project.type} ↗</span>
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="website">
      <header className="navbar">
        <Link
  to="/"
  className="brand-logo brand-logo-header"
  aria-label="TA Architects & Planners"
>
  <div className="brand-logo-main">
    <svg
      className="brand-mark"
      viewBox="0 0 112 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Geometric T */}
      <path
        d="M8 6H52M30 6V46"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="butt"
      />
      {/* Geometric Λ (A without crossbar) */}
      <path
        d="M60 46L82 6L104 46"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />
    </svg>
    <span className="brand-subtitle">Architects & Planners</span>
    <span className="brand-tagline">
      shaping dreams with art and science
    </span>
  </div>

  <span className="brand-divider" aria-hidden="true"></span>

  <span className="header-brand-services">
  Healthcare · Architecture · Interior · Landscape
  </span>
</Link>


        <nav
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          id="primary-navigation"
        >
          <a
            href="#work"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>

          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>

          <a
            href="#services"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>

          <Link
            to="/contact"
            className="mobile-contact-link"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <Link to="/contact" className="contact-link">
          LET'S TALK ↗
        </Link>
      </header>

      <main>
        <section className="hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow">
              ARCHITECTURE · INTERIOR · DESIGN
            </p>

            <h1>
              Beyond spaces.<br />
              Beyond imagination.
            </h1>

            <p className="hero-description">
              Creating meaningful architecture through
              thoughtful design, natural materials and
              timeless spaces.
            </p>

            <a href="#work" className="hero-button">
              EXPLORE PROJECTS ↗
            </a>
          </div>

          <div className="hero-bottom">
            <span>INDEPENDENT ARCHITECTURE STUDIO</span>
            <span>EST. 2026 — INDIA</span>
          </div>
        </section>

        <section className="introduction" id="about">
          <p className="eyebrow">01 / OUR PHILOSOPHY</p>

          <h2>
            Good architecture is not just seen.
            It is <span>experienced.</span>
          </h2>

          <p>
            We believe every space tells a story.
            Our approach combines creativity,
            functionality and a deep appreciation
            for the surrounding environment.
          </p>
        </section>

        <Portfolio />

        <section className="services" id="services">
          <p className="eyebrow">03 / WHAT WE DO</p>
          <h2>Designing for life.</h2>
          <p>
            Commercial Design · Interior Design · Residential Design · Healthcare Design
          </p>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">
            HAVE A PROJECT IN MIND?
          </p>

          <h2>Let's create something timeless.</h2>

          <Link to="/contact">
            START A CONVERSATION ↗
          </Link>
        </section>
      </main>

      <footer>
        <Link
          to="/"
          className="brand-logo footer-brand"
          aria-label="TA Architects & Planners"
        >
          <svg
            className="brand-mark"
            viewBox="0 0 112 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Geometric T */}
            <path
              d="M8 6H52M30 6V46"
              stroke="currentColor"
              strokeWidth="6.5"
              strokeLinecap="butt"
            />
            {/* Geometric Λ (A without crossbar) */}
            <path
              d="M60 46L82 6L104 46"
              stroke="currentColor"
              strokeWidth="6.5"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="brand-subtitle">Architects & Planners</span>
          <span className="brand-services">
            Healthcare design | Architecture | Interior | Landscape
          </span>
          <span className="brand-tagline">
            shaping dreams with art and science
          </span>
        </Link>

        <p className="footer-copyright">
          <span>© 2026</span>
          <svg
            className="copyright-mark"
            viewBox="0 0 112 52"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="TA"
          >
            <path
              d="M8 6H52M30 6V46"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="butt"
            />
            <path
              d="M60 46L82 6L104 46"
              stroke="currentColor"
              strokeWidth="7"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
          </svg>
          <span>Architects & Planners. All rights reserved.</span>
        </p>
      </footer>
    </div>
  );
}

export default Home;
