import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython } from '@fortawesome/free-brands-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "ReactJS",
    "JavaScript",
    "HTML",
    "CSS",
    "TailwindCSS",
    "NodeJS"
];

const labelsSecond = [
    "Python",
    "SQL",
    "Pandas",
    "Power BI",
    "MS Excel"
];

const labelsThird = [
    "Problem Solving",
    "Team Collaboration",
    "Time Management",
    "Leadership"
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Web Development</h3>
                    <p>I build responsive web applications using ReactJS, JavaScript, HTML, CSS, TailwindCSS, and NodeJS.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>Data & Analytics</h3>
                    <p>I work with Python, SQL, Pandas, Power BI, and Excel for data analysis, visualization, and extracting meaningful insights.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Core Strengths</h3>
                    <p>I bring strong problem-solving, teamwork, time-management, and leadership skills to technical and collaborative projects.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Strengths:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;