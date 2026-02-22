"use client";

export default function NavBar() {
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">Alger.</div>
        <div className="nav-links">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#projects">
            Projects
          </a>
          <a className="nav-link" href="#experience">
            Experience
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
