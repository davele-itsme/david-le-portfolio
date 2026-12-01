import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { navigate } from "gatsby";
import styled from "styled-components";
import { navLinks } from "../../config";

const StyledNavMenu = styled.nav`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 100vw;
  background-color: #020b16;
  z-index: 99;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 0.4rem;
`;

const StyledNavLink = styled.a`
  color: #ffffff;
  text-decoration: none;
  font-size: clamp(3rem, 4vw, 6vw);
  font-family: Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif;
  animation: text 1.6s alternate 1;
  user-select: none;
  cursor: pointer;

  &:hover {
    transition: 0.3s all ease-in-out;
    color: #4a586b;
  }
`;

function NavMenu({ closeMenu }) {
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

    if (anchor && typeof window !== "undefined" && window.fullpage_api) {
      window.fullpage_api.moveTo(anchor);
    } else {
      navigate(url);
    }
  };

  return (
    <StyledNavMenu aria-label="Primary navigation">
      {navLinks.map((item) => (
        <StyledNavLink
          key={item.name}
          href={item.url}
          onClick={(event) => handleClick(event, item)}
        >
          {item.name}
        </StyledNavLink>
      ))}
    </StyledNavMenu>
  );
}

NavMenu.propTypes = {
  closeMenu: PropTypes.func.isRequired,
};

export default NavMenu;
