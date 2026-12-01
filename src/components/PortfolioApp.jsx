import { useEffect, useRef } from "react";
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

  useEffect(() => {
    if (!sceneEl.current) return undefined;

    const parallaxInstance = new Parallax(sceneEl.current, {
      relativeInput: true,
    });

    parallaxInstance.enable();

    return () => parallaxInstance.disable();
  }, []);

  const handleScrollDown = () => {
    if (typeof window !== "undefined" && window.fullpage_api) {
      window.fullpage_api.moveSectionDown();
    }
  };

  return (
    <>
      <Header author={siteConfig.author} base={base} />
      <main className="main-container">
        <ReactFullpage
          render={() => (
            <ReactFullpage.Wrapper>
              <div data-anchor="main" className="section">
                <div className="content">
                  <div className="animated-logo">
                    <h1 className="styled-h1">DAVID LE</h1>
                    <div className="moving-area">
                      <div className="moving-line" />
                    </div>
                  </div>
                  <p className="styled-p">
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
                  <picture style={{ display: "contents" }}>
                    <source srcSet={`${base}profile.webp`} type="image/webp" />
                    <img
                      src={`${base}profile.png`}
                      alt="Profile"
                      id="profile"
                    />
                  </picture>
                </div>
              </div>
              <div data-anchor="about" className="section">
                <div className="content">
                  <h2 className="styled-h2">My story,</h2>
                  <p className="story-p">
                    Currently, I work at Mews, where I grew up from Junior
                    Engineer into Senior Backend Engineer within 2,5 years. Here
                    I focus on crafting thoughtful and inclusive payment
                    experiences that adhere to web standards for over 5 000
                    businesses and 2 000 000 guests all around the world.
                    <br />
                    <br />
                    Before now, I was intern Backend Engineer at Kamstrup, where
                    I worked on a suite of data analytics tools and services
                    tailored towards customers in Europe.
                    <br />
                    <br />
                    My current goal is to broaden and deepen my technical
                    expertise, by becoming full-stack engineer, that would enable
                    me to work on projects with much broader perspective and by
                    becoming a staff engineer, engaging on complex problems and
                    having broader impact.
                  </p>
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
