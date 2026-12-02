import { useEffect, useRef, useState } from "react";

const SECTIONS = [
  { label: "Home", anchor: "main" },
  { label: "Story", anchor: "about" },
  { label: "Work", anchor: "work" },
];

const EMAIL = "ledaodavid@gmail.com";

function Header({
  author = "David Le",
  base = "/",
  activeSection = "main",
  onNavigate,
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const contactRef = useRef(null);

  useEffect(() => {
    if (!isContactOpen) return undefined;

    const handlePointerDown = (event) => {
      if (contactRef.current && !contactRef.current.contains(event.target)) {
        setIsContactOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsContactOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isContactOpen]);

  const navigateToSection = (event, anchor) => {
    event.preventDefault();
    setIsContactOpen(false);

    if (onNavigate) {
      onNavigate(anchor);
      return;
    }

    if (typeof document !== "undefined") {
      const target =
        document.getElementById(anchor) ||
        document.querySelector(`[data-anchor="${anchor}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (typeof window !== "undefined") {
          window.history.pushState(null, "", `#${anchor}`);
        }
        return;
      }
    }

    if (typeof window !== "undefined") {
      window.location.assign(`${base}#${anchor}`);
    }
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      }
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <header className="site-header">
      <div className="header-left-island">
        <a
          href={`${base}#main`}
          className="site-brand"
          onClick={(event) => navigateToSection(event, "main")}
        >
          <span className="site-logo-mark">
            <svg
              viewBox="0 0 74 64"
              width="28"
              height="24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="David Le logo"
            >
              <path
                d="M10 51 L19 15"
                stroke="#FF4D5A"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              <path
                d="M27 17.5 H34.5 C42.2 17.5 47.5 23.5 47.5 32.5 C47.5 41.5 42.2 47.5 34.5 47.5 H27 V17.5 Z"
                stroke="currentColor"
                strokeWidth="4.8"
                strokeLinejoin="round"
              />
              <path
                d="M54.5 17.5 V47.5 H67"
                stroke="currentColor"
                strokeWidth="4.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="site-logo-text">{author}</span>
        </a>

        <nav className="island-nav" aria-label="Primary sections">
          {SECTIONS.map(({ label, anchor }) => {
            const isActive = activeSection === anchor;
            return (
              <a
                key={anchor}
                href={`${base}#${anchor}`}
                className={`island-nav-link${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "true" : undefined}
                onClick={(event) => navigateToSection(event, anchor)}
              >
                {label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="header-right-actions" ref={contactRef}>
        <button
          type="button"
          className={`contact-cta-btn${isContactOpen ? " is-open" : ""}`}
          aria-expanded={isContactOpen}
          aria-haspopup="dialog"
          onClick={() => setIsContactOpen((prev) => !prev)}
        >
          <span className="cta-dot" aria-hidden="true" />
          <span>Get in touch</span>
          <span className="cta-arrow" aria-hidden="true">
            ↗
          </span>
        </button>

        {isContactOpen ? (
          <div
            className="contact-popover"
            role="dialog"
            aria-label="Contact options"
          >
            <div className="contact-popover-kicker">Get in touch</div>

            <button
              type="button"
              className={`contact-email-btn${copied ? " is-copied" : ""}`}
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${EMAIL}`}
            >
              <span className="contact-email-text">{EMAIL}</span>
              <span className="contact-copy-pill">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>

            <div className="contact-popover-divider" aria-hidden="true" />

            <div className="contact-popover-links">
              <a className="contact-action-link" href={`mailto:${EMAIL}`}>
                <span className="contact-action-label">Email client</span>
                <span className="contact-action-meta">
                  <span>mailto</span>
                  <span className="contact-action-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
              <a
                className="contact-action-link"
                href="https://www.linkedin.com/in/dave-le/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-action-label">LinkedIn</span>
                <span className="contact-action-meta">
                  <span>/in/dave-le</span>
                  <span className="contact-action-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
              <a
                className="contact-action-link"
                href="https://github.com/davele-itsme"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact-action-label">GitHub</span>
                <span className="contact-action-meta">
                  <span>@davele-itsme</span>
                  <span className="contact-action-arrow" aria-hidden="true">
                    ↗
                  </span>
                </span>
              </a>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default Header;
