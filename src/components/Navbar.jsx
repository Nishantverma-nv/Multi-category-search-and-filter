import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ darkMode, setDarkMode }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        MultiSearch Platform
      </Link>

      <div className="nav-right">
        <button
          className="dark-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <Link to="/profile" className="profile-link">
          👤 Profile
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
 