import React from "react";
import "./Contact.css";

function Contact() {
    return (
        <div id="contact">
      <form
        action="https://formspree.io/f/xeozzner"
        method="POST"
        className="contact-form"
      >
        <h2>Contact Me</h2>
        <label htmlFor="email">Email Address</label>
        <input type="email" name="email" id="email" required placeholder="yourmail@gmail.com"/>
  
        <label htmlFor="message">Your Message</label>
        <textarea name="message" id="message" rows={5} required />
  
        <button type="submit">Send</button>
      </form>
        </div>
    );
}
  export default Contact;