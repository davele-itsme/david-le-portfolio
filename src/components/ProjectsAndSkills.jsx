import { useEffect, useRef, useState } from "react";
import { AiFillGithub } from "react-icons/ai";

const CAPABILITIES = [
  { name: "C# / .NET & Java", category: "Core" },
  { name: "Domain-Driven Design", category: "Architecture" },
  { name: "Payments & EMI Acquiring", category: "Domain" },
  { name: "AI Agent Workflows", category: "Tooling" },
  { name: "Rust & TypeScript", category: "Expanding" },
];

const PROJECTS = [
  {
    title: "Czechitas C# Lectures",
    url: "https://github.com/davele-itsme/Czechitas-CSharp-2-2024",
    description:
      "Structured C# curriculum and hands-on coding materials authored for Czechitas courses.",
    tags: ["C#", ".NET", "Mentoring"],
  },
  {
    title: "SCRUM Management Tool",
    url: "https://github.com/davele-itsme/Semester-project-3",
    description:
      "Three-tier collaborative platform combining Java and .NET Core to guide agile teams.",
    tags: ["Java", ".NET Core", "Architecture"],
  },
  {
    title: "Castle Road",
    url: "https://github.com/davele-itsme/Castle-road",
    description:
      "Playable Crossy-Road-inspired isometric 3D game engineered in Unity with C#.",
    tags: ["C#", "Unity", "Game Design"],
  },
  {
    title: "Sharestead",
    url: "https://github.com/davele-itsme/Sharestead",
    description:
      "Community-driven Android app for discovering and sharing video games with Firebase & Maps.",
    tags: ["Java", "Android", "Firebase"],
  },
];

const WORK_ITEM_DELAYS_MS = [0, 140, 280, 420, 560];
const MOBILE_MEDIA_QUERY = "(max-width: 980px)";

function ProjectsAndSkills({ isActive = false }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const stageRef = useRef(null);
  const startedRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    if (startedRef.current) return undefined;

    const startReveal = (initialDelayMs, stepScale = 1) => {
      if (startedRef.current) return;
      startedRef.current = true;

      const startTimer = window.setTimeout(() => {
        WORK_ITEM_DELAYS_MS.forEach((delayMs, index) => {
          const itemTimer = window.setTimeout(
            () => {
              setRevealedCount((prev) => Math.max(prev, index + 1));
            },
            Math.round(delayMs * stepScale),
          );
          timersRef.current.push(itemTimer);
        });
      }, initialDelayMs);

      timersRef.current.push(startTimer);
    };

    const isMobile =
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.(MOBILE_MEDIA_QUERY).matches);

    if (isActive) {
      startReveal(isMobile ? 50 : 380, isMobile ? 0.4 : 1);
      return undefined;
    }

    if (
      isMobile &&
      stageRef.current &&
      typeof IntersectionObserver !== "undefined"
    ) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            startReveal(50, 0.4);
          }
        },
        { threshold: 0.06, rootMargin: "0px 0px -5% 0px" },
      );

      observer.observe(stageRef.current);
      return () => observer.disconnect();
    }

    return undefined;
  }, [isActive]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  return (
    <div ref={stageRef} className="section-stage work-stage">
      <div
        className={`section-header-row work-anim-item${revealedCount >= 1 ? " is-work-revealed" : ""}`}
      >
        <div>
          <div className="eyebrow-kicker">03 &nbsp;·&nbsp; Selected Work</div>
          <h2 className="styled-h2">Projects &amp; Craft</h2>
        </div>

        <a
          className="github-pill-link"
          href="https://github.com/davele-itsme?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AiFillGithub size="1.1em" />
          <span>github.com/davele-itsme</span>
          <span className="pill-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>

      <div className="bento-grid">
        <div
          className={`crystal-tall work-anim-item${revealedCount >= 1 ? " is-work-revealed" : ""}`}
        >
          <div>
            <div className="crystal-kicker">Engineering Profile</div>
            <h3 className="tall-card-title">
              Product-minded Software &amp; Systems
            </h3>
            <p className="tall-card-copy">
              Experienced in C#, Java, and Domain-Driven Design across FinTech
              products, using AI-assisted workflows and agent orchestration in
              daily engineering while expanding into Rust for memory-safe
              systems.
            </p>
          </div>

          <div className="capability-table">
            {CAPABILITIES.map(({ name, category }) => (
              <div className="capability-row" key={name}>
                <span>{name}</span>
                <em>{category}</em>
              </div>
            ))}
          </div>
        </div>

        {PROJECTS.map(({ title, url, description, tags }, index) => (
          <a
            className={`project-crystal-card work-anim-item${revealedCount >= index + 2 ? " is-work-revealed" : ""}`}
            key={title}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <div className="project-card-top">
                <h3 className="project-card-title">{title}</h3>
                <span className="project-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="project-card-desc">{description}</p>
            </div>

            <div className="project-card-meta">
              {tags.map((tag, idx) => (
                <span key={tag}>
                  {idx > 0 ? " · " : ""}
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default ProjectsAndSkills;
