import React, { useState } from "react";
import profile from "../assets/profile.jpg";
import "../styles/Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  const scrollToSection = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });

    setActive(id.toLowerCase());
    setOpen(false);
  };

  return (
    <>
      {/* MOBILE HAMBURGER */}
      <div className="mobile-hamburger" onClick={() => setOpen(true)}>
        ☰
      </div>

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        {/* CLOSE BUTTON */}
        <div className="close-btn" onClick={() => setOpen(false)}>✕</div>

        {/* HEADER */}
        <div className="sidebar-header">
          <img src={profile} alt="Profile" className="sidebar-pic" />
          <div className="sidebar-name">Shahana Devi</div>
        </div>

        {/* SIDEBAR LINKS */}
        <ul className="sidebar-links">
          <li 
            className={active === "about" ? "active" : ""}
            onClick={() => scrollToSection("about")}
          >
            About
          </li>

          <li 
            className={active === "education" ? "active" : ""}
            onClick={() => scrollToSection("education")}
          >
            Education
          </li>

          <li 
            className={active === "skills" ? "active" : ""}
            onClick={() => scrollToSection("skills")}
          >
            Skills
          </li>

          <li 
            className={active === "projects" ? "active" : ""}
            onClick={() => scrollToSection("projects")}
          >
            Projects
          </li>

          <li 
            className={active === "internships" ? "active" : ""}
            onClick={() => scrollToSection("internships")}
          >
            Internships
          </li>

          <li 
            className={active === "publications" ? "active" : ""}
            onClick={() => scrollToSection("publications")}
          >
            Publications
          </li>

          <li
            className={active === "awards" ? "active" : ""}
            onClick={() => scrollToSection("awards")}
          >
            Awards
          </li>

          <li
            className={active === "volunteering" ? "active" : ""}
            onClick={() => scrollToSection("volunteering")}
          >
            Volunteering
          </li>

          <li
            className={active === "resume" ? "active" : ""}
            onClick={() => scrollToSection("resume")}
          >
            Resume
          </li>

          <li
            className={active === "contact" ? "active" : ""}
            onClick={() => scrollToSection("contact")}
          >
            Contact
          </li>
        </ul>
      </aside>

      {/* OVERLAY FOR MOBILE */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}
    </>
  );
};

export default Navbar;
