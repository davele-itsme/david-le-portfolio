import { AiFillGithub } from "react-icons/ai";

const SKILLS = [
  { label: "Domain-Driven Design (DDD)", accent: true },
  { label: "Product Builder", accent: true },
  { label: "AI & Agent Orchestration", accent: true },
  { label: "FinTech & Payments", accent: false },
  { label: "C# / .NET", accent: false },
  { label: "Java", accent: false },
  { label: "Rust (Systems Engineering)", accent: false },
  { label: "TypeScript / React", accent: false },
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
      "Three-tier collaborative application combining Java and .NET Core to guide agile teams.",
    tags: ["Java", "C# / .NET", "Architecture"],
  },
  {
    title: "Castle Road",
    url: "https://github.com/davele-itsme/Castle-road",
    description:
      "Playable Crossy-Road-inspired 3D game engineered in Unity with C#.",
    tags: ["C#", "Unity", "Product"],
  },
  {
    title: "Sharestead",
    url: "https://github.com/davele-itsme/Sharestead",
    description:
      "Community-driven Android app for discovering and sharing video games with Firebase & Maps.",
    tags: ["Java", "Android", "Firebase"],
  },
];

function ProjectsAndSkills() {
  return (
    <div className="projects-section">
      <h2 className="styled-h2 projects-heading">Projects &amp; Skills</h2>

      <div className="skill-group">
        {SKILLS.map(({ label, accent }) => (
          <span
            key={label}
            className={`skill-badge${accent ? " skill-badge--accent" : ""}`}
          >
            {label}
          </span>
        ))}
      </div>

      <p className="skill-note">
        Experienced in C#, Java, and Domain-Driven Design across FinTech
        products, using AI-assisted workflows and agent orchestration in daily
        engineering. Currently expanding into Rust for high-performance,
        memory-safe systems development.
      </p>

      <div className="projects-grid">
        {PROJECTS.map(({ title, url, description, tags }) => (
          <a
            className="project-card"
            key={title}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <div className="project-card-header">
                <h3 className="project-title">{title}</h3>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="project-desc">{description}</p>
            </div>
            <div className="project-tags">
              {tags.map((tag) => (
                <span className="project-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>

      <a
        className="more-link"
        href="https://github.com/davele-itsme?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
      >
        <AiFillGithub size="1.15em" />
        Explore more on GitHub ↗
      </a>
    </div>
  );
}

export default ProjectsAndSkills;
