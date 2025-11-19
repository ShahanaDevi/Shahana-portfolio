import React from "react";
import "../styles/SkillsCards.css";
import { FaPython, FaReact, FaHtml5, FaCss3Alt, FaGitAlt, FaDatabase, FaJava } from "react-icons/fa";

const Skills = () => {
  const skills = [
    { name: "Python", level: "Intermediate", icon: <FaPython /> },
    { name: "C++", level: "Intermediate", icon: <FaJava /> },
    { name: "React.js", level: "Intermediate", icon: <FaReact /> },
    { name: "HTML", level: "Intermediate", icon: <FaHtml5 /> },
    { name: "CSS", level: "Intermediate", icon: <FaCss3Alt /> },
    { name: "Git", level: "Intermediate", icon: <FaGitAlt /> },
    { name: "SQL", level: "Intermediate", icon: <FaDatabase /> },
    { name: "Java SpringBoot", level: "Intermediate", icon: <FaDatabase /> },
  ];

  return (
    <>

        <h2>Skills</h2>

        <div className="skills-grid">
          {skills.map((s, i) => (
            <div className="skill-card" key={i}>
              <div className="skill-icon">{s.icon}</div>
              <h3>{s.name}</h3>
              <p>{s.level}</p>
            </div>
          ))}
        </div>

        <p className="learning">And continuously learning more ✨</p>

      </>
  );
};

export default Skills;
