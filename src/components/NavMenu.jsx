import { useEffect } from "react";
import { navLinks } from "../../config/index.js";

function NavMenu({ closeMenu, base = "/" }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeMenu]);

  const handleClick = (event, { anchor, url, external }) => {
    if (external) {
      closeMenu();
      return;
    }

    event.preventDefault();
    closeMenu();

    if (anchor && typeof document !== "undefined") {
      const target =
        document.getElementById(anchor) ||
        document.querySelector(`[data-anchor="${anchor}"]`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        if (typeof window !== "undefined") {
          window.history.pushState(null, "", `#${anchor}`);
        }
        return;
      }
    }

    if (typeof window !== "undefined") {
      window.location.assign(`${base}${url}`);
    }
  };

  return (
    <nav className="nav-menu" aria-label="Primary navigation">
      {navLinks.map((item) => (
        <a
          className="nav-link"
          key={item.name}
          href={item.external ? item.url : `${base}${item.url}`}
          onClick={(event) => handleClick(event, item)}
        >
          {item.name}
        </a>
      ))}
    </nav>
  );
}

export default NavMenu;
