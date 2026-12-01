import { NavLink } from "react-router-dom";
import "../styles/Header.css"

import { useState } from "react";
import {Sun, Moon, Clock} from "lucide-react"
import type { ThemePreference } from "../types/Theme"

interface HeaderProps {
themePreference: ThemePreference
  changeThemePreference: (preference: ThemePreference) => void
}

const Header = ({themePreference, changeThemePreference}: HeaderProps) => {
  const [expanded, setExpanded] = useState(false)

  return (
<header className="header sticky-top">
      <nav className="navbar navbar-expand-lg d-flex justify-content-between p-4">

        <NavLink className="navbar-brand" to="/">
          My portfolio
        </NavLink>
         

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarContent"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded(!expanded)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${expanded ? "show" : ""}`}
          id="navbarContent"
        >
          <ul className="navbar-nav ms-auto flex-lg-row gap-3 gap-lg-4 list-unstyled">

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/projects"
                onClick={() => setExpanded(false)}
              >
                Prosjekter
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/experience"
                onClick={() => setExpanded(false)}
              >
                Jobb erfaring
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link"
                to="/education"
                onClick={() => setExpanded(false)}
              >
                Utdanning
              </NavLink>
            </li>
            <div className="theme-selector">
              <button
              type="button"
              className="theme-toggle"
              onClick={() => changeThemePreference("light")}
              aria-label="light mode"
              aria-pressed={themePreference === "light"}
              >
                <Sun />
              </button>
              <button
              type="button"
              className="theme-toggle"
              onClick={() => changeThemePreference("dark")}
              aria-label="dark mode"
              aria-pressed={themePreference === "dark"}
              >
                <Moon/>
              </button>

              <button
              type="button"
              className="theme-toggle"
              onClick={() => changeThemePreference("auto")}
              aria-label="auto mode"
              aria-pressed={themePreference === "auto"}
              >
                <Clock/>
              </button>
            </div>
          </ul>
        
        </div>

      </nav>
    </header>
  );
};

export default Header;
