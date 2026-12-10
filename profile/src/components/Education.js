import React from "react";
import "./Education.css"

function Education()
{
    return(
        <div id="edu" className="edu_sec">
            <div className="section">
            <h2 className="title">Education</h2>
                <div className="card">
                    <h3>Graphic Era Hill University</h3>
                    <p className="date">2022-2026</p>
                    <p className="course">Bachelor of Technology (CSE)</p>
                </div>
                <div className="card">
                    <h3>Jawahar Navodaya Vidhyalaya</h3>
                    <p className="date">2021-2022</p>
                    <p className="course">INTERMEDIATE</p>
                </div>
            </div>
            <div className="section">
            <h2 className="title">Experience</h2>
                <div className="card">
                    <h3>Salesforce</h3>
                    <p className="date">May-Aug 2025</p>
                    <p className="course">Salesforce Developer Intern</p>
                </div>
            </div>
        </div>
    );

}

export default Education;