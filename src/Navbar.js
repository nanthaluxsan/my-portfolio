import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Website Heading */}
      <div className="navbar-title">
        <h1>My Portfolio</h1>
      </div>

      {/* Navigation Links */}
      <div className="nav-links">
        <Link className="nav-item-bg" to="/">Home</Link>
        <Link className="nav-item-bg" to="/skills">Skills</Link>
        <Link className="nav-item-bg" to="/experience">Experience</Link>
        <Link className="nav-item-bg" to="/achievements">Achievements</Link>
        <Link className="nav-item-bg" to="/education">Education</Link>
        <Link className="nav-item-bg" to="/projects">Projects</Link>
        <Link className="nav-item-bg" to="/contact">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
