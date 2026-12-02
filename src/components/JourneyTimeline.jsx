import { useEffect, useRef, useState } from "react";
import {
  SLIDE_ONE_MILESTONES,
  SLIDE_TWO_MILESTONES,
} from "../data/timeline.js";

const MOBILE_MEDIA_QUERY = "(max-width: 980px)";

function useFirstVisitSequence(isActive, rowDelaysMs, wrapRef) {
  const [spineStarted, setSpineStarted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const startedRef = useRef(false);
  const timersRef = useRef([]);

  useEffect(() => {
    if (startedRef.current) return undefined;

    const startSequence = (initialDelayMs, stepScale = 1) => {
      if (startedRef.current) return;
      startedRef.current = true;

      const startTimer = window.setTimeout(() => {
        setSpineStarted(true);
        rowDelaysMs.forEach((delayMs, index) => {
          const rowTimer = window.setTimeout(
            () => {
              setRevealedCount((prev) => Math.max(prev, index + 1));
            },
            Math.round(delayMs * stepScale),
          );
          timersRef.current.push(rowTimer);
        });
      }, initialDelayMs);

      timersRef.current.push(startTimer);
    };

    const isMobile =
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.(MOBILE_MEDIA_QUERY).matches);

    if (isActive) {
      startSequence(isMobile ? 60 : 420, isMobile ? 0.45 : 1);
      return undefined;
    }

    if (
      isMobile &&
      wrapRef?.current &&
      typeof IntersectionObserver !== "undefined"
    ) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer.disconnect();
            startSequence(60, 0.45);
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );

      observer.observe(wrapRef.current);
      return () => observer.disconnect();
    }

    return undefined;
  }, [isActive, rowDelaysMs, wrapRef]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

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
  const wrapRef = useRef(null);
  const { spineStarted, revealedCount } = useFirstVisitSequence(
    isActive,
    SLIDE_ONE_DELAYS_MS,
    wrapRef,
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
        ref={wrapRef}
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
  const wrapRef = useRef(null);
  const { spineStarted, revealedCount } = useFirstVisitSequence(
    isActive,
    SLIDE_TWO_DELAYS_MS,
    wrapRef,
  );

  return (
    <div className="section-stage timeline-stage is-slide-two">
      <div
        ref={wrapRef}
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
