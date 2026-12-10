import React from "react";
import "./Aboutme.css"; 

function Aboutme() {
  return (
    <div id="aboutt" className="about-me">
      <div className="about-image">
        <img id="profile" src="/me.jpeg" alt="profile" />
      </div>
      <div className="about-content">
        <h3>About Me</h3>
        <p>
          Hello! I’m a B.Tech student specializing in Computer Science and Engineering.
          Passionate about coding, problem-solving, and software development, I have a
          strong foundation in C, C++, and Machine Learning. I enjoy building efficient
          algorithms and working on projects that blend technology and innovation.
        </p>
        <p>
          Currently, I’m exploring web development and artificial intelligence, constantly
          seeking opportunities to learn and grow. My goal is to leverage my technical
          skills to develop scalable and impactful solutions.
        </p>
        <p>
          Apart from coding, I love participating in hackathons, coding competitions, and
          tech meetups, where I get to challenge myself and collaborate with like-minded
          individuals. Let’s connect and build something amazing together!
        </p>
      </div>
    </div>
  );
}

export default Aboutme;
