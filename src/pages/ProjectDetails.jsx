import ScrollReveal from "../components/ScrollReveal";
import { useRef, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "../data/projects";
import "../App.css";

function ProjectDetails() {
  const { projectNumber } = useParams();
  const [activeImage, setActiveImage] = useState(null);
  const [activeDrawing, setActiveDrawing] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const touchStartX = useRef(null);
  const project = projects.find(
    (item) => item.number === projectNumber
  );

  const galleryLength = project?.gallery?.length ?? 0;
  const drawingLength = project?.drawings?.length ?? 0;
  const currentIndex = projects.findIndex(
    (item) => item.number === projectNumber
  );

  const previousProject =
    currentIndex >= 0
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;

  const nextProject =
    currentIndex >= 0
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  // MOBILE SWIPE NAVIGATION
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handlePhotoTouchEnd = (event) => {
    if (touchStartX.current === null || galleryLength === 0) return;

    const difference =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 50) {
      setActiveImage((current) =>
        (current + (difference > 0 ? 1 : -1) + galleryLength) %
        galleryLength
      );
    }

    touchStartX.current = null;
  };

  const handleDrawingTouchEnd = (event) => {
    if (touchStartX.current === null || drawingLength === 0) return;

    const difference =
      touchStartX.current - event.changedTouches[0].clientX;

    if (Math.abs(difference) > 50) {
      setActiveDrawing((current) =>
        (current + (difference > 0 ? 1 : -1) + drawingLength) %
        drawingLength
      );
    }

    touchStartX.current = null;
  };

  // PHOTO GALLERY KEYBOARD CONTROLS
  useEffect(() => {
    if (activeImage === null || galleryLength === 0) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveImage((current) => (current + 1) % galleryLength);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveImage(
          (current) => (current - 1 + galleryLength) % galleryLength
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, galleryLength]);

  // ARCHITECTURAL DRAWING KEYBOARD CONTROLS
  useEffect(() => {
    if (activeDrawing === null || drawingLength === 0) return;

    const handleDrawingKeys = (event) => {
      if (event.key === "Escape") {
        setActiveDrawing(null);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveDrawing((current) => (current + 1) % drawingLength);
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveDrawing(
          (current) => (current - 1 + drawingLength) % drawingLength
        );
      }
    };

    window.addEventListener("keydown", handleDrawingKeys);
    return () => {
      window.removeEventListener("keydown", handleDrawingKeys);
    };
  }, [activeDrawing, drawingLength]);

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project not found.</h1>
        <Link to="/">Back to homepage</Link>
      </div>
    );
  }

  return (
    <div className="website project-detail-page">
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
          id="project-navigation-menu"
        >
          <Link to="/#work" onClick={() => setMenuOpen(false)}>
            Projects
          </Link>

          <Link to="/#about" onClick={() => setMenuOpen(false)}>
            About
          </Link>

          <Link to="/#services" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
        </nav>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="project-navigation-menu"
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
        <section className="project-detail">
          <Link to="/#work" className="back-link">
            ← BACK TO PROJECTS
          </Link>

          <p className="eyebrow">
            PROJECT {project.number} / {project.type}
          </p>

          <h1>{project.name}</h1>

          <p className="project-location">{project.location}</p>

          <div className="project-detail-image">
            <img src={project.image} alt={project.name} />
          </div>

          <section className="project-gallery">
            <div className="gallery-heading">
              <p className="eyebrow">PROJECT GALLERY</p>
              <h2>Spaces in detail.</h2>
            </div>

            <div className="gallery-grid">
              {project.gallery.map((image, index) => (
                <button
                  className="gallery-item"
                  key={index}
                  onClick={() => setActiveImage(index)}
                >
                  <img
                    src={image}
                    alt={`${project.name} view ${index + 1}`}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>

            {activeImage !== null && (
              <div
                className="lightbox"
                onClick={() => setActiveImage(null)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handlePhotoTouchEnd}
              >
                <button
                  className="lightbox-close"
                  onClick={() => setActiveImage(null)}
                >
                  ×
                </button>

                <button
                  className="lightbox-prev"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage(
                      (activeImage - 1 + project.gallery.length) %
                        project.gallery.length
                    );
                  }}
                >
                  ‹
                </button>

                <img
                  src={project.gallery[activeImage]}
                  alt={project.name}
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="lightbox-counter">
                  {activeImage + 1} / {project.gallery.length}
                </div>

                <button
                  className="lightbox-next"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveImage(
                      (activeImage + 1) % project.gallery.length
                    );
                  }}
                >
                  ›
                </button>
              </div>
            )}
          </section>

          {/* ARCHITECTURAL DRAWINGS SECTION */}
          {project.drawings?.length > 0 && (
            <section className="architectural-drawings">
              <div className="drawings-heading">
                <p className="eyebrow">ARCHITECTURAL DRAWINGS</p>
                <h2>Behind the design.</h2>
              </div>

              <div className="drawings-grid">
                {project.drawings.map((drawing, index) => (
                  <div className="drawing-card" key={index}>
                    <button
                      type="button"
                      className="drawing-image drawing-open"
                      onClick={() => setActiveDrawing(index)}
                      aria-label={`Enlarge ${drawing.title}`}
                    >
                      <img
                        src={drawing.image}
                        alt={drawing.title}
                        loading="lazy"
                      />
                    </button>

                    <div className="drawing-info">
                      <h3>{drawing.title}</h3>
                      <span>{drawing.type}</span>
                    </div>
                  </div>
                ))}
              </div>

              {activeDrawing !== null && drawingLength > 0 && (
                <div
                  className="drawing-lightbox"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Architectural drawing viewer"
                  onClick={() => setActiveDrawing(null)}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleDrawingTouchEnd}
                >
                  <button
                    type="button"
                    className="drawing-close"
                    aria-label="Close drawing"
                    onClick={() => setActiveDrawing(null)}
                  >
                    ×
                  </button>

                  <button
                    type="button"
                    className="drawing-prev"
                    aria-label="Previous drawing"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDrawing(
                        (current) =>
                          (current - 1 + drawingLength) % drawingLength
                      );
                    }}
                  >
                    ‹
                  </button>

                  <div
                    className="drawing-lightbox-content"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={project.drawings[activeDrawing].image}
                      alt={project.drawings[activeDrawing].title}
                    />

                    <p>{project.drawings[activeDrawing].title}</p>

                    <span>
                      {String(activeDrawing + 1).padStart(2, "0")}
                      {" / "}
                      {String(drawingLength).padStart(2, "0")}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="drawing-next"
                    aria-label="Next drawing"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveDrawing(
                        (current) => (current + 1) % drawingLength
                      );
                    }}
                  >
                    ›
                  </button>
                </div>
              )}

              <p className="drawings-disclaimer">
                Illustrative concept drawings only. Not for construction.
              </p>
            </section>
          )}

          {/* MATERIALS AND FINISHES */}
          {project.materials?.length > 0 && (
            <ScrollReveal>
              <section className="project-materials">
                <div className="materials-heading">
                  <p className="eyebrow">MATERIALS & FINISHES</p>
                  <h2>A thoughtful palette.</h2>
                  <p>
                    An exploration of textures, tones and materials that define
                    the architectural character.
                  </p>
                </div>

                <div className="materials-grid">
                  {project.materials.map((material) => (
                    <article className="material-card" key={material.name}>
                      <div
                        className="material-swatch"
                        style={{ backgroundColor: material.color }}
                        aria-hidden="true"
                      />

                      <div className="material-info">
                        <span>{material.category}</span>
                        <h3>{material.name}</h3>
                        <p>{material.description}</p>
                      </div>
                    </article>
                  ))}
                </div>

                <p className="materials-disclaimer">
                  Illustrative material palette for concept presentation.
                </p>
              </section>
            </ScrollReveal>
          )}

          {/* DESIGN CONCEPT & PHILOSOPHY */}
          {project.concept && (
            <ScrollReveal>
              <section className="project-concept">
                <div className="concept-heading">
                  <p className="eyebrow">DESIGN CONCEPT / PHILOSOPHY</p>
                  <h2>{project.concept.heading}</h2>
                  <p className="concept-introduction">
                    {project.concept.introduction}
                  </p>
                </div>

                <div className="concept-grid">
                  <div className="concept-block">
                    <span>01 / DESIGN PHILOSOPHY</span>
                    <h3>{project.concept.philosophyTitle}</h3>
                    <p>{project.concept.philosophy}</p>
                  </div>

                  <div className="concept-block">
                    <span>02 / DESIGN APPROACH</span>
                    <h3>{project.concept.approachTitle}</h3>
                    <p>{project.concept.approach}</p>
                  </div>

                  <div className="concept-block">
                    <span>03 / SPATIAL EXPERIENCE</span>
                    <h3>{project.concept.experienceTitle}</h3>
                    <p>{project.concept.experience}</p>
                  </div>
                </div>

                <p className="concept-disclaimer">
                  Illustrative design narrative for a demonstration project.
                </p>
              </section>
            </ScrollReveal>
          )}

          <div className="project-meta">
            <div>
              <span>PROJECT TYPE</span>
              <p>{project.type}</p>
            </div>

            <div>
              <span>LOCATION</span>
              <p>{project.location}</p>
            </div>

            <div>
              <span>YEAR</span>
              <p>{project.year}</p>
            </div>

            <div>
              <span>AREA</span>
              <p>{project.area}</p>
            </div>
          </div>

          <ScrollReveal>
            <section className="project-description">
              <p className="eyebrow">ABOUT THE PROJECT</p>
              <h2>Design with purpose.</h2>
              <p>{project.description}</p>
            </section>
          </ScrollReveal>

          <div className="project-navigation">
            {previousProject && (
              <Link
                to={`/projects/${previousProject.number}`}
                className="previous-project"
              >
                <span>← PREVIOUS PROJECT</span>
                <h3>{previousProject.name}</h3>
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.number}`}
                className="next-project"
              >
                <span>NEXT PROJECT →</span>
                <h3>{nextProject.name}</h3>
              </Link>
            )}
          </div>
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

export default ProjectDetails;
