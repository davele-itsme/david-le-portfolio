import { useCallback, useEffect, useRef } from "react";
import Parallax from "parallax-js";
import { ReactTyped } from "react-typed";
import Header from "./Header.jsx";
import { JourneySlideOne, JourneySlideTwo } from "./JourneyTimeline.jsx";
import Moon from "./Moon.jsx";
import ProjectsAndSkills from "./ProjectsAndSkills.jsx";
import { siteConfig } from "../../config/index.js";
import { useSectionNavigation } from "../hooks/useSectionNavigation.js";

function PortfolioApp({ base = "/" }) {
  const sceneEl = useRef(null);
  const {
    activeSection,
    activeIndex,
    navActiveSection,
    isAnimated,
    moveToAnchor,
    handleScrollDown,
  } = useSectionNavigation();

  useEffect(() => {
    if (!sceneEl.current) return undefined;

    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  const cursorRingRef = useRef(null);
  const pointerRafRef = useRef(0);
  const pointerPosRef = useRef({ x: 0, y: 0, mx: 64, my: 38, interactive: false });

  useEffect(() => {
    return () => {
      if (pointerRafRef.current) {
        window.cancelAnimationFrame(pointerRafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback((event) => {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    pointerPosRef.current.x = event.clientX;
    pointerPosRef.current.y = event.clientY;
    pointerPosRef.current.mx = ((event.clientX - rect.left) / rect.width) * 100;
    pointerPosRef.current.my = ((event.clientY - rect.top) / rect.height) * 100;
    pointerPosRef.current.interactive = Boolean(
      event.target?.closest?.("a, button, [role='button']"),
    );

    if (pointerRafRef.current) return;

    pointerRafRef.current = window.requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const { x, y, mx, my, interactive } = pointerPosRef.current;
      target.style.setProperty("--mx", `${mx.toFixed(1)}%`);
      target.style.setProperty("--my", `${my.toFixed(1)}%`);

      if (cursorRingRef.current) {
        cursorRingRef.current.style.opacity = "1";
        cursorRingRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${interactive ? 1.35 : 1})`;
        cursorRingRef.current.classList.toggle("is-interactive", interactive);
      }
    });
  }, []);

  const handlePointerLeave = useCallback(() => {
    if (cursorRingRef.current) {
      cursorRingRef.current.style.opacity = "0";
    }
  }, []);

  return (
    <>
      <Header
        author={siteConfig.author}
        base={base}
        activeSection={navActiveSection}
        onNavigate={moveToAnchor}
      />
      <main
        className="main-container"
        data-section={navActiveSection}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div
          className="lunar-cursor-ring"
          ref={cursorRingRef}
          aria-hidden="true"
        />
        <div
          id="fullpage"
          className={`page-sections${isAnimated ? " is-animated" : ""}`}
          style={{
            transform: `translate3d(0px, -${activeIndex * 100}%, 0px)`,
          }}
        >
          <section data-anchor="main" className="section" aria-label="Home">
            <div className="section-stage hero-stage">
              <div className="eyebrow-kicker">
                Senior Software Engineer &amp; Product Builder &nbsp;·&nbsp; FinTech
                &amp; Systems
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
                    "/ FinTech Domain Expert",
                    "/ Domain-Driven Design Practitioner",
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

              <div className="hero-profile-card">
                <div className="hero-avatar-wrap">
                  <picture style={{ display: "contents" }}>
                    <source srcSet={`${base}profile.webp`} type="image/webp" />
                    <img
                      src={`${base}profile.png`}
                      alt="David Le"
                      id="profile"
                    />
                  </picture>
                </div>

                <div className="hero-profile-copy">
                  <div className="hero-profile-role">
                    Currently{" "}
                    <a
                      className="inline-company-link"
                      href="https://www.mews.com/en/products/payments"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @Mews
                    </a>
                    &nbsp;·&nbsp; Senior Software Engineer, Payments and
                    Acquiring
                  </div>
                  <p className="hero-profile-sub">
                    Building merchant acquiring for Mews Financial Services&apos;
                    EEA{" "}
                    <a
                      className="inline-company-link"
                      href="https://www.mews.com/en/press/mews-secures-emoney-license"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Electronic Money Institution (EMI) licence
                    </a>
                    , granted by De Nederlandsche Bank in 2026.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            data-anchor="about"
            className="section timeline-section"
            aria-label="My Story (2018 to 2021)"
          >
            <JourneySlideOne
              isActive={activeSection === "about"}
              onNavigate={moveToAnchor}
            />
          </section>

          <section
            data-anchor="journey"
            className="section timeline-section"
            aria-label="My Story (2023 to 2026)"
          >
            <JourneySlideTwo
              isActive={activeSection === "journey"}
              onNavigate={moveToAnchor}
            />
          </section>

          <section
            data-anchor="work"
            className="section"
            aria-label="Projects and Craft"
          >
            <ProjectsAndSkills isActive={activeSection === "work"} />
          </section>
        </div>
        <div
          id="slider-scroll-down"
          role="button"
          tabIndex={0}
          onClick={handleScrollDown}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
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
