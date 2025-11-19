import React from "react";
import profile from "../assets/profile.jpg";
import "../styles/Landing.css";

const Landing = () => {
  return (
    <>
      <div className="landing-container">

        <img src={profile} alt="Shahana Devi" className="landing-img" />

        <div className="landing-text">
          <h1>
            Hi, I’m <span className="highlight">Shahana Devi</span> 👋
          </h1>

          <h3>Welcome to my portfolio</h3>

          <p>
            Scroll down to explore my work, experience, and achievements.
          </p>
        </div>

      </div>
    </>
  );
};

export default Landing;
