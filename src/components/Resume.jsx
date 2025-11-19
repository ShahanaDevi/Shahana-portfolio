import React from "react";
import resume from "../assets/Shahana_Devi_V_Resume.pdf";

const Resume = () => {
  return (
    <>
      <h2>Resume</h2>

      <p>You can download my resume using the button below.</p>

      <a href={resume} download className="resume-btn">
        <i className="fas fa-download"></i> Download Resume
      </a>
    </>
  );
};

export default Resume;
