import React from "react";
import styled from "styled-components";
import { AiFillGithub } from "react-icons/ai";
import { StyledH2 } from "./StyledFonts";

const SectionContainer = styled.div`
  width: 58%;
  max-width: 800px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 11vh 2vw 5vh clamp(76px, 6vw, 100px);
  box-sizing: border-box;
`;

const Heading = styled(StyledH2)`
  margin: 0 0 1rem 0;
`;

const SkillGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 0.75rem;
`;

const SkillBadge = styled.span`
  font-family: "Futura light", sans-serif;
  font-size: 0.8rem;
  letter-spacing: 0.03em;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(2, 11, 22, 0.78);
  border: 1px solid
    ${({ $accent }) =>
      $accent ? "rgba(255, 77, 90, 0.65)" : "rgba(255, 255, 255, 0.18)"};
  color: #ffffff;
  backdrop-filter: blur(8px);
`;

const SkillNote = styled.p`
  font-family: "Futura light", sans-serif;
  font-size: 0.82rem;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.82);
  margin: 0 0 1.25rem 0;
  max-width: 640px;
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem;
  width: 100%;
`;

const ProjectCard = styled.a`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  text-decoration: none;
  color: #ffffff;
  background: rgba(2, 11, 22, 0.78);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(10px);
  transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: #ff4d5a;
    background: rgba(6, 32, 65, 0.88);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
`;

const ProjectTitle = styled.h3`
  font-family: "Futura", sans-serif;
  font-size: 0.95rem;
  font-weight: bold;
  margin: 0;
  color: #ffffff;
`;

const Arrow = styled.span`
  color: #ff4d5a;
  font-size: 0.9rem;
  flex-shrink: 0;
`;

const ProjectDesc = styled.p`
  font-family: "Futura light", sans-serif;
  font-size: 0.76rem;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.78);
  margin: 0 0 0.55rem 0;
`;

const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
`;

const Tag = styled.span`
  font-family: "Futura light", sans-serif;
  font-size: 0.68rem;
  color: #ff8a93;
  background: rgba(255, 77, 90, 0.14);
  padding: 0.15rem 0.5rem;
  border-radius: 4px;
`;

const MoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin-top: 1rem;
  font-family: "Futura light", sans-serif;
  font-size: 0.85rem;
  color: #ffffff;
  text-decoration: none;
  width: fit-content;
  border-bottom: 1px solid rgba(255, 77, 90, 0.65);
  padding-bottom: 0.15rem;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: #ff4d5a;
    border-color: #ff4d5a;
  }
`;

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
    <SectionContainer>
      <Heading>Projects &amp; Skills</Heading>

      <SkillGroup>
        {SKILLS.map(({ label, accent }) => (
          <SkillBadge key={label} $accent={accent}>
            {label}
          </SkillBadge>
        ))}
      </SkillGroup>

      <SkillNote>
        Experienced in C#, Java, and Domain-Driven Design across FinTech
        products, using AI-assisted workflows and agent orchestration in daily
        engineering. Currently expanding into Rust for high-performance,
        memory-safe systems development.
      </SkillNote>

      <ProjectsGrid>
        {PROJECTS.map(({ title, url, description, tags }) => (
          <ProjectCard
            key={title}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div>
              <CardHeader>
                <ProjectTitle>{title}</ProjectTitle>
                <Arrow aria-hidden="true">↗</Arrow>
              </CardHeader>
              <ProjectDesc>{description}</ProjectDesc>
            </div>
            <TagRow>
              {tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </TagRow>
          </ProjectCard>
        ))}
      </ProjectsGrid>

      <MoreLink
        href="https://github.com/davele-itsme?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
      >
        <AiFillGithub size="1.15em" />
        Explore more on GitHub ↗
      </MoreLink>
    </SectionContainer>
  );
}

export default ProjectsAndSkills;
