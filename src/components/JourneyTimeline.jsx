import { useState } from "react";

const SLIDE_ONE_MILESTONES = [
  {
    id: "mews-lead",
    side: "left",
    displayYear: "2026",
    period: "2025 - 2026 · Current",
    role: "Acquiring Tech Lead",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    badgeText: "EEA EMI Licence",
    badgeUrl: "https://www.mews.com/en/press/mews-secures-emoney-license",
    isCurrent: true,
    summary:
      "Leading the acquiring domain for Mews's regulated Electronic Money Institution licence in Europe.",
    details:
      "Operating as Tech Lead and Product Builder on Mews Financial Services (authorized by De Nederlandsche Bank), shaping the product and technical roadmap end-to-end as Mews becomes the first hospitality OS in the EEA to unify hotel operations and regulated finance.",
    tags: [
      "Acquiring Tech Lead",
      "EEA EMI",
      "Product Builder",
      "42M+ Stays",
      "AI Workflows",
    ],
  },
  {
    id: "mews-senior",
    side: "right",
    displayYear: "2023",
    period: "2023 - 2025",
    role: "Senior Software Engineer & Squad Lead",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    isMews: true,
    summary:
      "Promoted to Senior and Squad Lead, scaling hospitality payments across 85+ countries.",
    details:
      "Led a squad owning core payment reliability and global expansion across 15,000+ hospitality businesses and 42M+ guest stays, mentoring engineers and driving architectural quality.",
    tags: ["Squad Lead", "15,000+ Businesses", "85+ Countries", "Architecture"],
  },
  {
    id: "mews-se",
    side: "left",
    displayYear: "2021",
    period: "2021 - 2023",
    role: "Software Engineer",
    company: "Mews",
    companyUrl: "https://www.mews.com/en/products/payments",
    isMews: true,
    summary:
      "Joined FinTech R&D to build seamless, high-trust payment flows for global hospitality.",
    details:
      "Designed and shipped payment integrations and settlement workflows grounded in Domain-Driven Design across thousands of hospitality properties worldwide.",
    tags: ["C# / .NET", "FinTech", "Payments", "DDD"],
  },
];

const SLIDE_TWO_MILESTONES = [
  {
    id: "kamstrup",
    side: "right",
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
    side: "left",
    displayYear: "2018",
    period: "2018 - 2022",
    role: "Software Engineering",
    company: "VIA University College",
    companyUrl: "https://en.via.dk",
    summary:
      "Studied software architecture, distributed systems, and C# / Java engineering in Denmark.",
    details:
      "Built full-stack and three-tier distributed applications in C# / .NET and Java across international agile teams, from foundational systems design through industry engineering projects.",
    tags: ["C# / .NET", "Java", "Distributed Systems", "SCRUM"],
  },
];

function MilestoneRow({ item, isOpen, onToggle }) {
  const isLeft = item.side === "left";

  const yearBlock = (
    <div
      className={`timeline-year-col ${isLeft ? "align-start" : "align-end"}`}
      onClick={onToggle}
    >
      <div className="timeline-big-year">{item.displayYear}</div>
      <div className="timeline-period-sub">{item.period}</div>
    </div>
  );

  const contentBlock = (
    <div
      className={`timeline-content-col ${isLeft ? "is-left" : "is-right"}${
        isOpen ? " is-open" : ""
      }`}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      onClick={onToggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onToggle();
        }
      }}
    >
      <div className="timeline-entry-top">
        <div className="timeline-mobile-year">{item.period}</div>
        <div className="timeline-role-row">
          <h3 className="timeline-role-heading">{item.role}</h3>
          <span className="timeline-toggle-pill" aria-hidden="true">
            {isOpen ? "Less −" : "More +"}
          </span>
        </div>
        <div className="timeline-org-row">
          <a
            className="inline-company-link"
            href={item.companyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            {item.company}
          </a>
          {item.badgeUrl ? (
            <>
              <span className="timeline-org-sep">·</span>
              <a
                className="inline-company-link timeline-emi-link"
                href={item.badgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
              >
                {item.badgeText} ↗
              </a>
            </>
          ) : null}
        </div>
      </div>

      <p className="timeline-summary-text">{item.summary}</p>

      <div className={`timeline-expand-wrap${isOpen ? " is-open" : ""}`}>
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
      className={`timeline-row${rowStateClass}${isOpen ? " is-expanded" : ""}`}
    >
      {isLeft ? contentBlock : yearBlock}

      <div className="timeline-axis-col">
        <button
          type="button"
          className="timeline-node-btn"
          aria-label={`Toggle ${item.role} details`}
          onClick={onToggle}
        >
          <span className="timeline-node-dot" />
        </button>
      </div>

      {isLeft ? yearBlock : contentBlock}
    </div>
  );
}

export function JourneySlideOne({ onNavigate }) {
  const [openId, setOpenId] = useState(null);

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

      <div className="timeline-split-wrap is-first-half">
        <div className="timeline-center-spine" aria-hidden="true" />

        <div className="timeline-rows">
          {SLIDE_ONE_MILESTONES.map((item) => (
            <MilestoneRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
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

export function JourneySlideTwo({ onNavigate }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="section-stage timeline-stage is-slide-two">
      <div className="timeline-split-wrap is-second-half">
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
          {SLIDE_TWO_MILESTONES.map((item) => (
            <MilestoneRow
              key={item.id}
              item={item}
              isOpen={openId === item.id}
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
