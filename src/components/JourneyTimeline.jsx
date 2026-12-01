import { useEffect, useRef, useState } from "react";

const SLIDE_ONE_MILESTONES = [
  {
    id: "mews-lead",
    side: "left",
    displayYear: "2026",
    period: "2025 - 2026 · Current",
    role: "Product Builder (Acquiring Tech Lead)",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    badgeText: "EEA EMI Licence",
    badgeUrl: "https://www.mews.com/en/press/mews-secures-emoney-license",
    isCurrent: true,
    summary:
      "Leading the acquiring domain for Mews's regulated Electronic Money Institution licence in Europe.",
    details:
      "Driving the technical roadmap for acquiring at Mews Financial Services and shaping product direction with the product manager. Mews Financial Services holds an Electronic Money Institution (EMI) licence granted by De Nederlandsche Bank.",
    tags: ["EEA EMI"],
  },
  {
    id: "mews-senior",
    side: "right",
    displayYear: "2023",
    period: "2023 - 2025",
    role: "Senior Software Engineer",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    isMews: true,
    summary:
      "Promoted to Senior Software Engineer, scaling hospitality payments across 85+ countries.",
    details:
      "Improved payment automation, built SEPA Direct Debit workflows, and applied Domain-Driven Design (DDD) practices to help decompose the payments monolith into microservices.",
    tags: ["15,000+ Businesses", "85+ Countries", "DDD", "Microservices"],
  },
  {
    id: "czechitas",
    side: "left",
    displayYear: "2023",
    period: "2023 - 2024",
    role: "C# Coach & Mentor",
    company: "Czechitas",
    companyUrl: "https://www.czechitas.cz",
    summary:
      "Mentored and coached women breaking into software engineering through hands-on C# courses.",
    details:
      "Guided students from foundational C# syntax and object-oriented programming to building practical applications, helping women grow their confidence and transition into IT.",
    tags: ["C# / .NET", "Mentoring", "Education"],
  },
];

const SLIDE_TWO_MILESTONES = [
  {
    id: "mews-se",
    side: "right",
    displayYear: "2021",
    period: "2021 - 2023",
    role: "Software Engineer",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    isMews: true,
    summary:
      "Joined FinTech R&D to build seamless, high-trust payment flows for global hospitality.",
    details:
      "Integrated Apple Pay, Google Pay, and iDEAL and worked on payment automation for hospitality businesses.",
    tags: ["C# / .NET", "FinTech", "Payments"],
  },
  {
    id: "kamstrup",
    side: "left",
    displayYear: "2020",
    period: "2020 - 2021",
    role: "Software Engineer Intern",
    company: "Kamstrup",
    companyUrl: "https://www.kamstrup.com",
    summary:
      "Engineered data analytics tools and backend services for utility providers across Europe.",
    details:
      "Contributed to production smart-metering analytics pipelines and internal engineering tooling, turning high-volume utility telemetry into actionable insights for European customers.",
    tags: ["Backend Services", "Data Analytics", "Smart Metering"],
  },
  {
    id: "via",
    side: "right",
    displayYear: "2018",
    period: "2018 - 2022",
    role: "Software Engineering",
    company: "VIA University College",
    companyUrl: "https://en.via.dk",
    summary:
      "Studied software architecture, distributed systems, C#, Java, JavaScript, and MAL in Denmark. Earned a 12, the highest grade on the Danish scale, for my final project.",
    details:
      "Built full-stack and three-tier distributed applications in C# / .NET and Java across international agile teams, from foundational systems design through industry engineering projects.",
    tags: ["C# / .NET", "Java", "JavaScript", "Distributed Systems", "SCRUM"],
  },
  {
    id: "gymnasium",
    side: "left",
    displayYear: "2010",
    period: "2010 - 2018",
    role: "General Education",
    company: "Gymnasium of František Palacký",
    companyUrl: "https://www.gfp.cz/",
    summary:
      "Completed general academic grammar school in Czechia, participating in regional math competitions.",
    details:
      "Chose Math and IT electives alongside core academic studies, completing final graduation exams (Maturita) in Mathematics, Informatics, Czech, and English.",
    tags: ["Mathematics", "Informatics", "Regional Math Competitions"],
  },
];

function useFirstVisitSequence(isActive, rowDelaysMs) {
  const [spineStarted, setSpineStarted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const completedRef = useRef(false);

  useEffect(() => {
    if (!isActive || completedRef.current) return undefined;

    const timers = [];
    const startTimer = window.setTimeout(() => {
      setSpineStarted(true);
      rowDelaysMs.forEach((delayMs, index) => {
        const rowTimer = window.setTimeout(() => {
          setRevealedCount((prev) => Math.max(prev, index + 1));
          if (index === rowDelaysMs.length - 1) {
            completedRef.current = true;
          }
        }, delayMs);
        timers.push(rowTimer);
      });
    }, 420);

    timers.push(startTimer);
    return () => {
      if (!completedRef.current) {
        timers.forEach((id) => window.clearTimeout(id));
      }
    };
  }, [isActive, rowDelaysMs]);

  return { spineStarted, revealedCount };
}

function MilestoneRow({ item, isOpen, onToggle, isRevealed }) {
  const isLeft = item.side === "left";
  const detailId = `${item.id}-details`;

  const yearBlock = (
    <div
      className={`timeline-year-col ${isLeft ? "align-start" : "align-end"}`}
      onClick={onToggle}
    >
      <div className="timeline-big-year">{item.displayYear}</div>
      <div className="timeline-period-sub">{item.period}</div>
    </div>
  );

  const organization = (
    <div className="timeline-org-row">
      {item.companyUrl ? (
        <a
          className="inline-company-link"
          href={item.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.company}
        </a>
      ) : (
        <span className="inline-company-link">{item.company}</span>
      )}
      {item.badgeUrl ? (
        <>
          <span className="timeline-org-sep">·</span>
          <a
            className="inline-company-link timeline-emi-link"
            href={item.badgeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {item.badgeText} ↗
          </a>
        </>
      ) : null}
    </div>
  );

  const contentBlock = (
    <div
      className={`timeline-content-col ${isLeft ? "is-left" : "is-right"}${isOpen ? " is-open" : ""}`}
    >
      <div className="timeline-mobile-year">{item.period}</div>
      <div className="timeline-role-row">
        <h3 className="timeline-role-heading">{item.role}</h3>
        <button
          type="button"
          className="timeline-toggle-pill"
          aria-label={`${isOpen ? "Less" : "More"} about ${item.role}`}
          aria-expanded={isOpen}
          aria-controls={detailId}
          onClick={onToggle}
        >
          {isOpen ? "Less −" : "More +"}
        </button>
      </div>
      {organization}
      <p className="timeline-summary-text">{item.summary}</p>
      <div id={detailId} className="timeline-expand-wrap" aria-hidden={!isOpen}>
        <div className="timeline-expand-inner">
          <p className="timeline-detail-text">{item.details}</p>
          <div className="timeline-tag-list">
            {item.tags.map((tag) => (
              <span className="timeline-tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const rowStateClass = item.isCurrent
    ? " is-current"
    : item.isMews
      ? " is-mews"
      : "";

  return (
    <div
      className={`timeline-row${rowStateClass}${isRevealed ? " is-row-revealed" : ""}`}
    >
      {isLeft ? contentBlock : yearBlock}

      <div className="timeline-axis-col">
        <button
          type="button"
          className="timeline-node-btn"
          aria-label={`Toggle ${item.role} details`}
          aria-expanded={isOpen}
          aria-controls={detailId}
          onClick={onToggle}
        >
          <span className="timeline-node-dot" />
        </button>
      </div>

      {isLeft ? yearBlock : contentBlock}
    </div>
  );
}

const SLIDE_ONE_DELAYS_MS = [180, 700, 1220];
const SLIDE_TWO_DELAYS_MS = [180, 620, 1060, 1500];

export function JourneySlideOne({ isActive = false, onNavigate }) {
  const [openId, setOpenId] = useState(null);
  const { spineStarted, revealedCount } = useFirstVisitSequence(
    isActive,
    SLIDE_ONE_DELAYS_MS,
  );

  return (
    <div className="section-stage timeline-stage is-slide-one">
      <div className="section-header-row timeline-stage-header">
        <div>
          <div className="eyebrow-kicker">02 &nbsp;·&nbsp; Journey</div>
          <h2 className="styled-h2">My Story</h2>
          <div className="timeline-hint-caption">
            Click any milestone to explore details
          </div>
        </div>
      </div>

      <div
        className={`timeline-split-wrap is-first-half${spineStarted ? " is-revealed" : ""}`}
      >
        <div className="timeline-center-spine" aria-hidden="true" />

        <div className="timeline-rows">
          {SLIDE_ONE_MILESTONES.map((item, index) => (
            <MilestoneRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              isRevealed={index < revealedCount}
              onToggle={() =>
                setOpenId((prev) => (prev === item.id ? null : item.id))
              }
            />
          ))}
        </div>

        <div className="timeline-bridge-row is-bottom">
          <button
            type="button"
            className="timeline-bridge-btn"
            onClick={() => onNavigate?.("journey")}
          >
            <span>2020 - 2018</span>
            <span aria-hidden="true">↓</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function JourneySlideTwo({ isActive = false, onNavigate }) {
  const [openId, setOpenId] = useState(null);
  const { spineStarted, revealedCount } = useFirstVisitSequence(
    isActive,
    SLIDE_TWO_DELAYS_MS,
  );

  return (
    <div className="section-stage timeline-stage is-slide-two">
      <div
        className={`timeline-split-wrap is-second-half${spineStarted ? " is-revealed" : ""}`}
      >
        <div className="timeline-center-spine" aria-hidden="true" />

        <div className="timeline-bridge-row is-top">
          <button
            type="button"
            className="timeline-bridge-btn"
            onClick={() => onNavigate?.("about")}
          >
            <span aria-hidden="true">↑</span>
            <span>2021 - 2026</span>
          </button>
        </div>

        <div className="timeline-rows is-second-rows">
          {SLIDE_TWO_MILESTONES.map((item, index) => (
            <MilestoneRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              isRevealed={index < revealedCount}
              onToggle={() =>
                setOpenId((prev) => (prev === item.id ? null : item.id))
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}
