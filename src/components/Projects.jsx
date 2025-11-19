import React from "react";
import "../styles/Cards.css";

const Projects = () => {

  const projects = [
    {
      title: "AI/ML-Based E-Learning Platform for Diverse Disabilities",
      description:
        "Inclusive web application with voice-to-text, screen reader support, and accessibility UI using React.js.",
    },
    {
      title: "Stock Market Viewing Portal",
      description:
        "Full-stack portal using Spring Boot, React.js, MongoDB, and Finnhub API with real-time stock tracking.",
    },
    {
      title: "View More Projects",
      description: "Click to explore all my projects on GitHub.",
      link: "https://github.com/ShahanaDevi",
    },
  ];

  return (
    <>

        <h2>Projects</h2>

        <div className="slider-container">
          <div className="slider">
            {projects.map((p, i) => (
              <div
                key={i}
                className="card"
                onClick={() => p.link && window.open(p.link)}
                style={{ cursor: p.link ? "pointer" : "default" }}
              >
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </div>

     </>
  );
};

export default Projects;
