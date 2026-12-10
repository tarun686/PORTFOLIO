import React, { useEffect, useState } from "react";
import "./App.css";
import Skills from "./components/Skills";
import Aboutme from "./components/Aboutme";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Aboutme />
      <Skills />
      <Education/>
      <Projects/>
      <Contact/>
      <Footer/>
    </div>
  );
}

function Navbar() {
  return (
    <nav className="nav">
      <div>
        <h1>
          Port<span className="span-col">folio</span>
        </h1>
      </div>
      <div id="nav_link" className="d-flex">
        <a href="#aboutt">About me</a>
        <a href="#edu">Education</a>
        <a href="#project">Projects</a>
      </div>
    </nav>
  );
}

function Hero() {
  const words = ["Learner.", "Programmer.", "Developer.", "Engineer."];
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  useEffect(() => {
    let typingTimeout;
    const currentWord = words[wordIndex];
  
    if (charIndex < currentWord.length) {
      typingTimeout = setTimeout(() => {
        setText(currentWord.slice(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 150);
    } else {
      typingTimeout = setTimeout(() => {
        setText("");
        setCharIndex(0);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 1000);
    }
  
    return () => clearTimeout(typingTimeout); // Clean up
  }, [charIndex, wordIndex, words]);
  

  return (
    <div className="contain">
      <div className="info">
        <h6 style={{ color: "grey" }}>Hello there I'm</h6>
        <h1>
          Tarun <span className="span-col">Chaturvedi</span>
        </h1>
        <h3>
          -I'm a passionate <span id="me">{text}</span>
        </h3>
        <div id="social">
          <a href="https://instagram.com/tarunn_.__" className="icon">
            <i className="fa fa-instagram"></i>
          </a>
          <a href="https://github.com/tarun686" className="icon">
            <i className="fa fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/tarun-chaturvedi-tc/" className="icon">
            <i className="fa fa-twitter"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/tarun-chaturvedi-tc/"
            className="icon"
          >
            <i className="fa fa-linkedin"></i>
          </a>
        </div>
      </div>
      <div>
        <img src="/imagee.png" id="image" alt="hero" height="600px" />
      </div>
    </div>
  );
}

export default App;
