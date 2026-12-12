import React from "react";
import "./Projects.css"
function Projects() {
  return (
    <div id="project" className="project-sec">
      <h1 className="project-title">Projects</h1>
      <div className="project-cards">
        <a href="https://github.com/tarun686/CROWD-MONITORING-SYSTEM" target="_blank"
rel="noopener noreferrer">
        <div className="card" style={{ width: "18rem" }}>
          <img className="card-img-top" src="/crowd.jpeg" alt="Crowd Project" />
          <div className="card-body">
            <h3 className="name">Crowd Monitoring System</h3>
            <p className="card-text">
            Developed a real-time crowd monitoring system with live detection and crowd threshold alerts.</p>
          </div>
        </div>
        </a>

            <a href="https://github.com/tarun686/REAL_TIME_COLOR_DETECTION" target="_blank"
rel="noopener noreferrer">
        <div className="card" style={{ width: "18rem" }}>
          <img className="card-img-top" src="/color1_1.jpg" alt="Color Tool" />
          <div className="card-body">
            <h3 className="name">Real Time Color Detector</h3>
            <p className="card-text">
            This is to detect the color of object in real time. This program is made with PYTHON and using OPEN-CV. </p>
          </div>
        </div>
            </a>

            <a href="https://tarun686.github.io/OS_VISUALISER/" target="_blank"
rel="noopener noreferrer">
        <div className="card" style={{ width: "18rem" }}>
          <img className="card-img-top" src="/os.png" alt="OS Visualizer" />
          <div className="card-body">
            <h3 className="name">Visulearn</h3>
            <p className="card-text">
            Designed an interactive OS visualizer for varios OS algorithms using the Canvas API and JavaScript.</p>
          </div>
        </div>
        </a>
        <a href="https://github.com/tarun686/big_integer" target="_blank"
rel="noopener noreferrer">
        <div className="card" style={{ width: "18rem" }}>
          <img className="card-img-top" src="/bigI.png" alt="Big Data" />
          <div className="card-body">
            <h3 className="name">BIG-I</h3>
            <p className="card-text">
            Implemented a custom Big Integer library in C for arithmetic operations on very large numbers. </p>
          </div>
        </div>
        </a>
        <a href="https://github.com/tarun686/RIDEMATE" target="_blank"
rel="noopener noreferrer">
        <div className="card" style={{ width: "18rem" }}>
          <img className="card-img-top" src="/Ridemate.png" alt="RideMate" />
          <div className="card-body">
            <h3 className="name">RideMate</h3>
            <p className="card-text">
            A university car and bike pooling Application using MERN stack to reduce daily commute cost and reduce traffic and carbon footprints. </p>
          </div>
        </div>
        </a>
      </div>
    </div>
  );
}

export default Projects;
