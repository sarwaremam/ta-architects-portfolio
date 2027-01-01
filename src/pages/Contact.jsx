import ScrollReveal from "../components/ScrollReveal";
import { useForm, ValidationError } from "@formspree/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Contact() {
  const [formState, submitForm] = useForm("mpprojww");
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "",
    location: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  return (
    <div className="website contact-page">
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
          id="contact-navigation"
        >
          <Link
            to="/"
            className="mobile-contact-link"
            onClick={() => setMenuOpen(false)}
          >
            ← Back to Home
          </Link>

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
          aria-controls="contact-navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <Link to="/" className="contact-link">
          BACK TO HOME ↗
        </Link>
      </header>

      <main className="contact-main">
        <ScrollReveal>
          <section className="contact-hero">
            <Link to="/" className="back-link">
              ← BACK TO HOME
            </Link>

            <p className="eyebrow">LET'S COLLABORATE</p>

            <h1>
              Let's design something
              <br />
              meaningful.
            </h1>

            <p>
              Every meaningful space begins with a conversation.
              Tell us about your project, and let's explore
              what's possible together.
            </p>
          </section>
        </ScrollReveal>

        <section className="contact-content">
          <div className="contact-information">
            <p className="eyebrow">GET IN TOUCH</p>

            <h2>Start a conversation.</h2>

            <p>
              Whether you're planning a new residence,
              commercial space, or interior project,
              we'd love to hear your ideas.
            </p>

            <div className="contact-details">
              <div>
                <span>EMAIL</span>
                <a href="mailto:tafeem.jmi@gmail.com">
                  tafeem.jmi@gmail.com
                </a>
              </div>

              <div>
                <span>LOCATION</span>
                <p>Patna, India</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={submitForm}>
            <div className="form-group">
              <label htmlFor="name">YOUR NAME</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
              />
            </div>
            <div className="form-group">
  <label htmlFor="phone">PHONE NUMBER</label>
  <input
    type="tel"
    id="phone"
    name="phone"
    placeholder="+91 8114419583"
    required
  />
</div>

            <div className="form-group">
              <label htmlFor="projectType">PROJECT TYPE</label>
              <select
                id="projectType"
                name="projectType"
                required
                value={formData.projectType}
                onChange={handleChange}
              >
                <option value="">Select project type</option>
                <option value="Residential">Residential</option>
                <option value="Commercial">Commercial</option>
                <option value="Interior Design">Interior Design</option>
                <option value="Healthcare">Healthcare</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="location">PROJECT LOCATION</label>
              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="City, Country"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">TELL US ABOUT YOUR PROJECT</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your project..."
              />
            </div>

            <ValidationError errors={formState.errors} />

            {formState.succeeded && (
              <p className="form-success" role="status">
                Thank you! Your project inquiry has been submitted successfully.
              </p>
            )}

            <button
              type="submit"
              className="submit-inquiry"
              disabled={formState.submitting || formState.succeeded}
            >
              {formState.submitting
                ? "SENDING..."
                : formState.succeeded
                  ? "INQUIRY SENT ✓"
                  : "SEND PROJECT INQUIRY ↗"}
            </button>
          </form>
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

export default Contact;
