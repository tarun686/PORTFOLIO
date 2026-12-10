import React from "react";
import "./Skills.css";

function Skills() {
  const programmingSkills = [
    { name: "C/C++", level: 80 },
    { name: "JavaScript", level: 75 },
    { name: "Python", level: 60 },
    { name: "SQL", level: 80 },
  ];

  const frameworkSkills = [
    { name: "React", level: 60 },
    { name: "jQuery", level: 65 },
  ];

  const softSkills = [
    "Data Structures",
    "OOPs",
    "Problem Solving",
    "Critical Thinking",
  ];

  return (
    <div id="skill" className="skills-section">
      <h1 className="skills-title">Skills</h1>
      <div className="skills-grid">
       
        <div className="skills-column">
          <h3 className="column-title">Languages</h3>
          {programmingSkills.map((skill, index) => (
            <div className="skill-item-inline" key={index}>
              <span className="skill-name">{skill.name}</span>
              <div className="skill-bar-inline">
                <div
                  className="skill-progress-inline"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="skill-percent">{skill.level}%</span>
            </div>
          ))}
        </div>

       
        <div className="skills-column">
          <h3 className="column-title">Tools & Soft Skills</h3>

          {frameworkSkills.map((skill, index) => (
            <div className="skill-item-inline" key={index}>
              <span className="skill-name">{skill.name}</span>
              <div className="skill-bar-inline">
                <div
                  className="skill-progress-inline"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
              <span className="skill-percent">{skill.level}%</span>
            </div>
          ))}

          <div className="soft-skills">
            {softSkills.map((skill, index) => (
              <span className="sp" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
