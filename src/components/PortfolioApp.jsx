import { useCallback, useEffect, useRef, useState } from "react";
import Parallax from "parallax-js";
import { ReactTyped } from "react-typed";
import Header from "./Header.jsx";
import { JourneySlideOne, JourneySlideTwo } from "./JourneyTimeline.jsx";
import Moon from "./Moon.jsx";
import ProjectsAndSkills from "./ProjectsAndSkills.jsx";
import { siteConfig } from "../../config/index.js";

const SECTION_ORDER = ["main", "about", "journey", "work"];
const SCROLLING_SPEED = 700;
const DESKTOP_MEDIA_QUERY = "(min-width: 981px)";

function getInitialSection() {
  if (typeof window !== "undefined" && window.location.hash) {
    const hash = window.location.hash.replace("#", "");
    if (SECTION_ORDER.includes(hash)) return hash;
  }
  return "main";
}

function isDesktopViewport() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.(DESKTOP_MEDIA_QUERY).matches)
  );
}

// Exact fullPage.js v4 wheel acceleration helpers (10-sample tail vs 70-sample window)
function getAverage(elements, number) {
  let sum = 0;
  const lastElements = elements.slice(Math.max(elements.length - number, 1));
  for (let i = 0; i < lastElements.length; i += 1) {
    sum += lastElements[i];
  }
  return Math.ceil(sum / number);
}

function isAccelerating(scrollings) {
  const averageEnd = getAverage(scrollings, 10);
  const averageMiddle = getAverage(scrollings, 70);
  return averageEnd >= averageMiddle;
}

function PortfolioApp({ base = "/" }) {
  const sceneEl = useRef(null);
  const [activeSection, setActiveSection] = useState("main");
  const [isAnimated, setIsAnimated] = useState(false);

  const activeSectionRef = useRef(activeSection);
  const canScrollRef = useRef(true);
  const scrollTimerRef = useRef(null);
  const mobileNavTargetRef = useRef(null);
  const mobileNavTimerRef = useRef(null);

  activeSectionRef.current = activeSection;

  // Sync initial URL hash after hydration without transition, then enable smooth 700ms ease transitions
  useEffect(() => {
    const initial = getInitialSection();
    if (initial !== "main") {
      activeSectionRef.current = initial;
      setActiveSection(initial);
      if (!isDesktopViewport()) {
        document
          .querySelector(`[data-anchor="${initial}"]`)
          ?.scrollIntoView({ behavior: "auto", block: "start" });
      }
    }

    let innerRaf = 0;
    const outerRaf = window.requestAnimationFrame(() => {
      innerRaf = window.requestAnimationFrame(() => {
        setIsAnimated(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(outerRaf);
      window.cancelAnimationFrame(innerRaf);
    };
  }, []);

  useEffect(() => {
    if (!sceneEl.current) return undefined;

    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  const clearMobileNavLock = useCallback(() => {
    mobileNavTargetRef.current = null;
    if (mobileNavTimerRef.current) {
      window.clearTimeout(mobileNavTimerRef.current);
      mobileNavTimerRef.current = null;
    }
  }, []);

  const moveToAnchor = useCallback(
    (anchor, { updateHistory = true, replaceHistory = false } = {}) => {
      if (!anchor || !SECTION_ORDER.includes(anchor)) return false;

      if (isDesktopViewport()) {
        window.scrollTo(0, 0);
        if (anchor === activeSectionRef.current) return false;

        canScrollRef.current = false;
        if (scrollTimerRef.current) {
          window.clearTimeout(scrollTimerRef.current);
        }
        scrollTimerRef.current = window.setTimeout(() => {
          canScrollRef.current = true;
          scrollTimerRef.current = null;
        }, SCROLLING_SPEED);

        activeSectionRef.current = anchor;
        setActiveSection(anchor);

        if (updateHistory && window.location.hash !== `#${anchor}`) {
          if (replaceHistory) {
            window.history.replaceState(null, "", `#${anchor}`);
          } else {
            window.history.pushState(null, "", `#${anchor}`);
          }
        }
        return true;
      }

      if (typeof document === "undefined") return false;
      const target = document.querySelector(`[data-anchor="${anchor}"]`);
      if (!target) return false;

      clearMobileNavLock();
      mobileNavTargetRef.current = anchor;
      mobileNavTimerRef.current = window.setTimeout(clearMobileNavLock, 900);

      activeSectionRef.current = anchor;
      setActiveSection(anchor);

      if (
        updateHistory &&
        typeof window !== "undefined" &&
        window.location.hash !== `#${anchor}`
      ) {
        if (replaceHistory) {
          window.history.replaceState(null, "", `#${anchor}`);
        } else {
          window.history.pushState(null, "", `#${anchor}`);
        }
      }

      target.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    },
    [clearMobileNavLock],
  );

  // Desktop fullPage.js-identical wheel, keyboard, touch, and responsive breakpoint handling
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    let scrollings = [];
    let prevTime = Date.now();
    let touchStartY = null;

    const moveByStep = (step) => {
      const currentIndex = SECTION_ORDER.indexOf(activeSectionRef.current);
      const nextAnchor = SECTION_ORDER[currentIndex + step];
      if (nextAnchor) {
        moveToAnchor(nextAnchor, { replaceHistory: false });
      }
    };

    const handleWheel = (e) => {
      if (!isDesktopViewport()) return;
      if (e.ctrlKey || e.metaKey) return;

      const curTime = Date.now();
      const value = e.wheelDelta || -e.deltaY || -e.detail;
      const delta = Math.max(-1, Math.min(1, value));
      const deltaY = e.deltaY || 0;
      const deltaX = e.deltaX || 0;

      const isScrollingVertically =
        !e.shiftKey &&
        (Math.abs(deltaX) < Math.abs(deltaY) || Math.abs(deltaX) === 0);

      if (!isScrollingVertically) return;

      const timeline = e.target.closest?.(".timeline-section");
      if (timeline) {
        const { scrollTop, scrollHeight, clientHeight } = timeline;
        const canScroll = deltaY > 0
          ? scrollTop < scrollHeight - clientHeight - 1
          : scrollTop > 0;
        if (canScroll) return;
      }

      e.preventDefault();

      if (delta === 0) return;

      if (scrollings.length > 149) {
        scrollings.shift();
      }
      scrollings.push(Math.abs(value));

      const timeDiff = curTime - prevTime;
      prevTime = curTime;

      if (timeDiff > 200) {
        scrollings = [];
      }

      if (canScrollRef.current && isAccelerating(scrollings)) {
        if (delta < 0) {
          moveByStep(1);
        } else {
          moveByStep(-1);
        }
      }
    };

    const handleKeyDown = (event) => {
      if (!isDesktopViewport()) return;
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const tag = event.target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        event.target?.isContentEditable
      ) {
        return;
      }
      if (event.key === " " && (tag === "BUTTON" || tag === "A")) {
        return;
      }

      const currentIndex = SECTION_ORDER.indexOf(activeSectionRef.current);
      let targetIndex = null;

      if (
        event.key === "ArrowDown" ||
        event.key === "PageDown" ||
        (event.key === " " && !event.shiftKey)
      ) {
        targetIndex = currentIndex + 1;
      } else if (
        event.key === "ArrowUp" ||
        event.key === "PageUp" ||
        (event.key === " " && event.shiftKey)
      ) {
        targetIndex = currentIndex - 1;
      } else if (event.key === "Home") {
        targetIndex = 0;
      } else if (event.key === "End") {
        targetIndex = SECTION_ORDER.length - 1;
      }

      if (targetIndex !== null) {
        event.preventDefault();
        if (canScrollRef.current && SECTION_ORDER[targetIndex]) {
          moveToAnchor(SECTION_ORDER[targetIndex]);
        }
      }
    };

    const handleTouchStart = (event) => {
      if (!isDesktopViewport()) return;
      touchStartY = event.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (event) => {
      if (!isDesktopViewport() || touchStartY === null) return;
      const endY = event.changedTouches[0]?.clientY;
      const startY = touchStartY;
      touchStartY = null;
      if (typeof endY !== "number") return;

      const diff = startY - endY;
      if (Math.abs(diff) > 45 && canScrollRef.current) {
        moveByStep(Math.sign(diff));
      }
    };

    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleBreakpointChange = (event) => {
      if (event.matches) {
        window.scrollTo(0, 0);
      } else {
        const target = document.querySelector(
          `[data-anchor="${activeSectionRef.current}"]`,
        );
        target?.scrollIntoView({ behavior: "auto", block: "start" });
      }
    };

    if (!mql.matches && activeSectionRef.current !== "main") {
      const target = document.querySelector(
        `[data-anchor="${activeSectionRef.current}"]`,
      );
      target?.scrollIntoView({ behavior: "auto", block: "start" });
    }

    document.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    mql.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      mql.removeEventListener("change", handleBreakpointChange);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, [moveToAnchor]);

  // Mobile/tablet native scroll active-section observer (<= 980px)
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    const sections = document.querySelectorAll(".section[data-anchor]");
    const observer = new IntersectionObserver(
      (entries) => {
        if (isDesktopViewport()) return;

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const anchor = entry.target.getAttribute("data-anchor");
          if (!anchor) return;

          if (mobileNavTargetRef.current) {
            if (anchor === mobileNavTargetRef.current) {
              clearMobileNavLock();
            } else {
              return;
            }
          }

          activeSectionRef.current = anchor;
          setActiveSection(anchor);

          const shouldUpdateHash =
            window.location.hash !== `#${anchor}` &&
            (window.location.hash !== "" || anchor !== "main");

          if (shouldUpdateHash) {
            window.history.replaceState(null, "", `#${anchor}`);
          }
        });
      },
      { threshold: 0.45 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      clearMobileNavLock();
    };
  }, [clearMobileNavLock]);

  // Support browser back/forward and external hash changes
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const syncFromLocationHash = () => {
      const hash = window.location.hash.replace("#", "") || "main";
      if (SECTION_ORDER.includes(hash)) {
        moveToAnchor(hash, { updateHistory: false });
      }
    };

    window.addEventListener("popstate", syncFromLocationHash);
    window.addEventListener("hashchange", syncFromLocationHash);
    return () => {
      window.removeEventListener("popstate", syncFromLocationHash);
      window.removeEventListener("hashchange", syncFromLocationHash);
    };
  }, [moveToAnchor]);

  const handleScrollDown = () => {
    const currentIndex = SECTION_ORDER.indexOf(activeSectionRef.current);
    if (currentIndex >= 0 && currentIndex < SECTION_ORDER.length - 1) {
      moveToAnchor(SECTION_ORDER[currentIndex + 1]);
    }
  };

  const activeIndex = Math.max(0, SECTION_ORDER.indexOf(activeSection));
  const navActiveSection =
    activeSection === "journey" ? "about" : activeSection;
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
