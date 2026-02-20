import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const SunIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = ({ size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z" />
  </svg>
);

export default function Navbar() {
  const [light, setLight] = useState(
    () => localStorage.getItem("pref-theme") === "light"
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light", light);
    localStorage.setItem("pref-theme", light ? "light" : "dark");
  }, [light]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const toggleTheme = () => setLight(v => !v);
  const toggleDrawer = () => setDrawerOpen(v => !v);
  const closeDrawer = () => setDrawerOpen(false);

  const NavItem = ({ to, children, end = false }) => (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        "nav-link" + (isActive ? " active" : "")
      }
      onClick={closeDrawer}
    >
      {children}
    </NavLink>
  );

  return (
    <header className="site-header">
      <div className="container edge-bar">

        <div className="edge-left">
          <button
            className={"hamburger " + (drawerOpen ? "open" : "")}
            onClick={toggleDrawer}
            aria-label="Toggle menu"
            aria-expanded={drawerOpen}
            type="button"
          >
            <span className="hamburger-inner" />
          </button>

          <div className="logo">Akshat Sharma</div>
        </div>

        <nav className="nav">
          <NavItem to="/" end>Home</NavItem>
          <NavItem to="/about">About</NavItem>
          <NavItem to="/projects">Projects</NavItem>
          <NavItem to="/achievements">Achievements</NavItem>
          <NavItem to="/contact">Contact</NavItem>
        </nav>

        <div className="edge-right">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            aria-pressed={light}
            type="button"
          >
            {light ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>

      <div
        className={"mobile-overlay " + (drawerOpen ? "show" : "")}
        onClick={closeDrawer}
      />

      <aside className={"mobile-drawer " + (drawerOpen ? "open" : "")}>
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-top">
            <div className="logo small">Akshat Sharma</div>
            <button
              className="close-drawer"
              onClick={closeDrawer}
              aria-label="Close menu"
              type="button"
            >
              ×
            </button>
          </div>

          <nav className="mobile-nav">
            <NavItem to="/" end>Home</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/projects">Projects</NavItem>
            <NavItem to="/achievements">Achievements</NavItem>
            <NavItem to="/contact">Contact</NavItem>
          </nav>
        </div>
      </aside>
    </header>
  );
}
