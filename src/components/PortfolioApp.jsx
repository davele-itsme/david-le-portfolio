import { useEffect, useRef, useState } from "react";
import Parallax from "parallax-js";
import ReactFullpagePkg from "@fullpage/react-fullpage";
import { ReactTyped } from "react-typed";
import Header from "./Header.jsx";
import Moon from "./Moon.jsx";
import ProjectsAndSkills from "./ProjectsAndSkills.jsx";
import { siteConfig } from "../../config/index.js";

const ReactFullpage = ReactFullpagePkg.default || ReactFullpagePkg;

function PortfolioApp({ base = "/" }) {
  const sceneEl = useRef(null);
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      if (["main", "about", "work"].includes(hash)) return hash;
    }
    return "main";
  });

  useEffect(() => {
    if (!sceneEl.current) return undefined;

    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  // Keep active section in sync on mobile/tablet native scrolling as well
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const sections = document.querySelectorAll(".section[data-anchor]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const anchor = entry.target.getAttribute("data-anchor");
            if (anchor) setActiveSection(anchor);
          }
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const moveToAnchor = (anchor) => {
    if (typeof window !== "undefined" && window.fullpage_api) {
      window.fullpage_api.moveTo(anchor);
      return;
    }
    const target = document.querySelector(`[data-anchor="${anchor}"]`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollDown = () => {
    if (typeof window !== "undefined" && window.fullpage_api) {
      window.fullpage_api.moveSectionDown();
    }
  };

  return (
    <>
      <Header
        author={siteConfig.author}
        base={base}
        activeSection={activeSection}
      />
      <main className="main-container">
        <ReactFullpage
          responsiveWidth={980}
          anchors={["main", "about", "work"]}
          afterLoad={(_origin, destination) => {
            if (destination?.anchor) {
              setActiveSection(destination.anchor);
            }
          }}
          onLeave={(_origin, destination) => {
            if (destination?.anchor) {
              setActiveSection(destination.anchor);
            }
          }}
          render={() => (
            <ReactFullpage.Wrapper>
              <div data-anchor="main" className="section">
                <div className="section-stage hero-stage">
                  <div className="eyebrow-kicker">
                    Senior Backend Engineer &nbsp;·&nbsp; FinTech &amp; Systems
                  </div>

                  <div className="animated-logo">
                    <h1 className="styled-h1">DAVID LE</h1>
                    <div className="moving-area">
                      <div className="moving-line" />
                    </div>
                  </div>

                  <p className="styled-p hero-typed-line">
                    <ReactTyped
                      strings={[
                        "/ Product-minded Software Engineer",
                        "/ FinTech & DDD Practitioner",
                        "/ Product Builder",
                        "/ AI-Driven Engineering",
                        "/ Advocate for continuous learning",
                        "/ Dreamer",
                      ]}
                      typeSpeed={40}
                      backSpeed={25}
                      loop
                    />
                  </p>

                  <div className="crystal-card hero-profile-card">
                    <div className="hero-avatar-wrap">
                      <picture style={{ display: "contents" }}>
                        <source
                          srcSet={`${base}profile.webp`}
                          type="image/webp"
                        />
                        <img
                          src={`${base}profile.png`}
                          alt="David Le"
                          id="profile"
                        />
                      </picture>
                    </div>

                    <div className="hero-profile-copy">
                      <div className="hero-profile-role">
                        Currently @ <strong>Mews</strong> &nbsp;·&nbsp; Payments
                        &amp; Web Standards
                      </div>
                      <p className="hero-profile-sub">
                        Crafting inclusive, high-trust payment experiences for
                        5,000+ hospitality businesses and 2M+ guests worldwide.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="hero-explore-btn"
                      onClick={() => moveToAnchor("work")}
                    >
                      <span>View Work</span>
                      <span aria-hidden="true">↓</span>
                    </button>
                  </div>
                </div>
              </div>

              <div data-anchor="about" className="section">
                <div className="section-stage story-stage">
                  <div className="section-header-row">
                    <div>
                      <div className="eyebrow-kicker">02 — Journey</div>
                      <h2 className="styled-h2">My Story</h2>
                    </div>
                  </div>

                  <div className="story-bento">
                    <div className="crystal-card story-main-card">
                      <p className="story-p">
                        Currently, I work at <strong>Mews</strong>, where I grew
                        from Junior Engineer into Senior Backend Engineer within
                        2.5 years. Here I focus on crafting thoughtful and
                        inclusive payment experiences that adhere to web
                        standards for over 5,000 businesses and 2,000,000 guests
                        all around the world.
                      </p>
                      <p className="story-p">
                        Before Mews, I was a Backend Engineer Intern at{" "}
                        <strong>Kamstrup</strong>, working on a suite of data
                        analytics tools and services tailored toward utility
                        customers across Europe.
                      </p>
                      <p className="story-p">
                        My current goal is to broaden and deepen my technical
                        expertise — evolving into a full-stack and staff-level
                        engineer capable of owning complex problems end-to-end
                        with broader product and architectural impact.
                      </p>
                    </div>

                    <div className="story-side-col">
                      <div className="crystal-card story-stat-card">
                        <div className="crystal-kicker">Current Impact</div>
                        <div className="stat-big">5,000+ Businesses</div>
                        <p className="stat-desc">
                          Powering global hospitality payments for 2M+ guests at
                          Mews — promoted Junior to Senior in 2.5 years.
                        </p>
                      </div>

                      <div className="crystal-card story-stat-card">
                        <div className="crystal-kicker">Trajectory</div>
                        <div className="stat-big">Staff &amp; Full-Stack</div>
                        <p className="stat-desc">
                          Combining deep backend DDD &amp; FinTech foundations
                          with product UI, AI agent workflows, and Rust.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div data-anchor="work" className="section">
                <ProjectsAndSkills />
              </div>
            </ReactFullpage.Wrapper>
          )}
        />
        <div
          id="slider-scroll-down"
          role="button"
          tabIndex={0}
          onClick={handleScrollDown}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              handleScrollDown();
            }
          }}
        >
          SCROLL DOWN
          <span id="bounce-line" />
        </div>
        <Moon sceneEl={sceneEl} base={base} />
      </main>
    </>
  );
}

export default PortfolioApp;
