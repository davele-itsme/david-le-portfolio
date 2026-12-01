import { useState } from "react";
import { AiFillGithub, AiFillLinkedin, AiFillMail } from "react-icons/ai";
import NavMenu from "./NavMenu.jsx";
import NavToggler from "./NavToggler.jsx";

function Header({ author = "David Le", base = "/" }) {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const handleLogoClick = () => {
    setIsNavOpen(false);
    if (typeof window !== "undefined" && window.fullpage_api) {
      window.fullpage_api.moveTo("main");
    } else if (typeof window !== "undefined") {
      window.location.assign(base);
    }
  };

  return (
    <header className="site-header">
      <div
        className="row-div"
        role="button"
        tabIndex={0}
        onClick={handleLogoClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            handleLogoClick();
          }
        }}
        style={{ gap: "10px", cursor: "pointer" }}
      >
        <span
          className="site-logo"
          style={{ display: "inline-flex", alignItems: "center" }}
        >
          <svg
            viewBox="0 0 74 64"
            width="34"
            height="30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="David Le logo"
          >
            <path
              d="M10 51 L19 15"
              stroke="#FF4D5A"
              strokeWidth="5.4"
              strokeLinecap="round"
            />
            <path
              d="M27 17.5 H34.5 C42.2 17.5 47.5 23.5 47.5 32.5 C47.5 41.5 42.2 47.5 34.5 47.5 H27 V17.5 Z"
              stroke="currentColor"
              strokeWidth="4.8"
              strokeLinejoin="round"
            />
            <path
              d="M54.5 17.5 V47.5 H67"
              stroke="currentColor"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="site-logo">{author}</span>
      </div>

      {isNavOpen ? (
        <NavMenu closeMenu={() => setIsNavOpen(false)} base={base} />
      ) : null}

      <div className="row-div">
        <a
          className="social-link"
          href="https://github.com/davele-itsme"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Github"
        >
          <AiFillGithub fontSize="2em" />
        </a>

        <a
          className="social-link"
          href="https://www.linkedin.com/in/dave-le/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Linkedin"
        >
          <AiFillLinkedin fontSize="2em" />
        </a>

        <a
          className="social-link"
          href="mailto:ledaodavid@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mail"
        >
          <AiFillMail fontSize="2em" />
        </a>

        <NavToggler
          onClick={() => setIsNavOpen(!isNavOpen)}
          isOpen={isNavOpen}
        />
      </div>
    </header>
  );
}

export default Header;
