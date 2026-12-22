import React, { useState } from "react";
import "../assets/styles/Project.scss";

const projects = [
    {
        name: "Brewlytics",
        category: "Café business intelligence",
        image: `${process.env.PUBLIC_URL}/projects/brewlytics.png`,
        alt: "Brewlytics café viability analysis homepage",
        description: "A café viability planning platform for exploring a business idea before investing in it. It combines revenue and profitability projections with break-even, demand, location, competition, and investment-risk assessments into a clear viability score.",
        technologies: ["React", "Node.js", "Express", "PostgreSQL"],
        link: "https://github.com/aditi-0207/Brewlytics",
        linkLabel: "View on GitHub",
        liveLink: "https://brewlytics-puce.vercel.app/",
    },
    {
        name: "InsightLedger",
        category: "Full-stack sales analytics",
        image: `${process.env.PUBLIC_URL}/projects/insightledger.png`,
        alt: "InsightLedger analytics platform homepage",
        description: "A full-stack analytics platform that turns uploaded sales data into decision-ready insights. It supports CSV, Excel, and table-based PDF files, then surfaces revenue and order KPIs, monthly and regional trends, and top-performing products, cities, and states.",
        technologies: ["React", "FastAPI", "Pandas", "Recharts"],
        link: "https://github.com/aditi-0207/InsightLedger",
        linkLabel: "View on GitHub",
        liveLink: "https://insightledger-frontend.vercel.app/",
    },
    {
        name: "Blinkit Sales Dashboard",
        category: "Power BI · Retail analytics",
        image: `${process.env.PUBLIC_URL}/projects/blinkit-dashboard.png`,
        alt: "Power BI dashboard showing Blinkit outlet and product sales analytics",
        description: "An interactive retail sales dashboard that compares outlet performance, product categories, and customer ratings. KPI cards and visual breakdowns show total and average sales, item counts, outlet establishment trends, outlet size, location tier, and fat content.",
        technologies: ["Power BI", "SQL", "DAX", "Data visualization"],
        link: "https://github.com/Aditi2107/RetailRadar-Blinkit-Sales-Insights-Engine",
        linkLabel: "View on GitHub",
    },
    {
        name: "Personal Portfolio",
        category: "Web development · Portfolio",
        image: `${process.env.PUBLIC_URL}/projects/portfolio-preview.png`,
        alt: "Personal portfolio homepage with a dark theme and purple wave design",
        description: "This portfolio brings together my featured projects, technical experience, and contact details in one responsive site. It uses a clean dark interface with a purple wave visual, theme switching, and dedicated sections for projects and experience.",
        technologies: ["React", "TypeScript", "SCSS", "Responsive design"],
        link: "https://github.com/aditi-0207/Portfolio",
        linkLabel: "View on GitHub",
        liveLink: "https://aditi-roy-portfolio.vercel.app/",
    },
];

function Project() {
    const [activeIndex, setActiveIndex] = useState(0);
    const project = projects[activeIndex];
    const showProject = (index: number) => setActiveIndex((index + projects.length) % projects.length);

    return (
        <section className="projects-container" id="projects" aria-label="Selected projects">
            <div className="projects-heading">
                <div>
                    <p className="projects-eyebrow">A selection of my work</p>
                    <h1>Featured Projects</h1>
                </div>
                <span className="projects-count">0{activeIndex + 1} <span>/</span> 0{projects.length}</span>
            </div>

            <div className="project-showcase" aria-live="polite">
                <div className="project-preview">
                    <img key={project.image} src={project.image} alt={project.alt} />
                    <span className="preview-label">Project preview</span>
                </div>
                <div className="project-details">
                    <p className="project-category">{project.category}</p>
                    <h2>{project.name}</h2>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-tech" aria-label="Technologies">
                        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <div className="project-links">
                        <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                            {project.linkLabel}<span aria-hidden="true"> ↗</span>
                        </a>
                        {project.liveLink && (
                            <a className="project-link project-live-link" href={project.liveLink} target="_blank" rel="noreferrer">
                                Visit live site<span aria-hidden="true"> ↗</span>
                            </a>
                        )}
                    </div>
                    <div className="carousel-controls">
                        <button type="button" onClick={() => showProject(activeIndex - 1)} aria-label="Previous project">←</button>
                        <div className="carousel-dots" aria-label="Choose a project">
                            {projects.map((item, index) => (
                                <button key={item.name} type="button" className={index === activeIndex ? "active" : ""}
                                    onClick={() => showProject(index)} aria-label={`Show ${item.name}`} aria-current={index === activeIndex ? "true" : undefined} />
                            ))}
                        </div>
                        <button type="button" onClick={() => showProject(activeIndex + 1)} aria-label="Next project">→</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Project;
