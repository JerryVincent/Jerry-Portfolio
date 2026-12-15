import project1 from "../assets/projects/project-1.png";
import project2 from "../assets/projects/project-2.png";

export const HERO_CONTENT = `Full-stack software engineer with 2+ years of practical experience in development and teaching, including 1.5+ years in Germany. I build and deploy web applications with React, TypeScript, Node.js, Java / Spring Boot and PostgreSQL, from REST APIs to live deployment. Currently pursuing an MSc in Geoinformatics and Spatial Data Science at the University of Münster and seeking a junior full-stack, frontend or backend role.`;

export const ABOUT_TEXT = `Full-stack software engineer with 2+ years of practical experience in development and teaching, including 1.5+ years in Germany. I build and deploy web applications with React, TypeScript, Node.js, Java / Spring Boot and PostgreSQL, from REST APIs to live deployment. Seeking a junior full-stack, frontend or backend role.`;

export const EXPERIENCES = [
  {
    year: "10/2026 – Present",
    role: "Software Developer — SPOCKLY",
    company: "Institute for Geoinformatics (ifgi), University of Münster",
    location: "Münster, Germany",
    description: `Building SPOCKLY (Visual Spatial Data Science for Schools), a Blockly web app that lets high-school students filter, chart and map real spatial data without coding. Blocks compile to a JSON pipeline plan, enabling step-by-step previews, validation and a swappable execution engine. Connected 3 open data APIs behind one interface and a shared data contract for parallel team work; prototyping with Claude Code.`,
    technologies: ["React", "TypeScript", "Blockly", "Zustand", "Vite"],
  },
  {
    year: "04/2026 – 10/2026",
    role: "Programming Tutor — Python (Part-Time)",
    company: "Institute for Geoinformatics (ifgi), University of Münster",
    location: "Münster, Germany",
    description: `Led weekly sessions on Python fundamentals, debugging and simple QGIS plugins.`,
    technologies: ["Python", "QGIS"],
  },
  {
    year: "04/2025 – 04/2026",
    role: "Software Developer (Intern → Working Student)",
    company: "openSenseLab gGmbH",
    location: "Münster, Germany",
    description: `Shipped full-stack features in a 5-person team on a large open-source environmental-data platform, including a redesigned, user-friendly device-setup flow. Built map clustering that merged ~85% of GPS-noise points, keeping the map responsive across thousands of points, and a bulk sensor-data download. Re-architected auth (JWT for APIs, HTTP-only sessions), wrote Vitest tests across ~7 API routes and documented APIs with OpenAPI.`,
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Vitest",
      "OpenAPI",
    ],
  },
  {
    year: "04/2022 – 09/2022",
    role: "Web Developer Intern",
    company: "Allievo",
    location: "Kerala, India",
    description: `Built a full-stack Web3 application with Solidity smart contracts and a responsive frontend.`,
    technologies: ["Solidity", "Ethereum", "JavaScript"],
  },
];

export const PROJECTS = [
  {
    title: "openSenseMap-edu",
    subtitle: "Interactive SQL Learning Platform — Master's Thesis (12/2025 – Present)",
    image: project1,
    description:
      "Deployed platform where students learn SQL through guided scenarios on live environmental sensor data, with a sandboxed query engine, validation and 3 user roles.",
    technologies: [
      "Spring Boot",
      "PostgreSQL",
      "TypeScript",
      "CodeMirror",
      "Render",
    ],
    link: "https://github.com/JerryVincent/opensensemap-edu",
    liveLink: "https://opensensemap-edu.onrender.com",
  },
  {
    title: "Breezeplan",
    subtitle: "Weather-Based Activity Recommender (2025)",
    image: project2,
    description:
      "A Q-learning engine ranks 35+ activities from live weather data and learns from user choices.",
    technologies: ["React", "FastAPI", "MongoDB", "Render"],
    link: "https://github.com/JerryVincent/Breezeplan_Frontend",
    liveLink: "https://breezeplan.netlify.app/",
    apiLink: "https://breezeplan-api.onrender.com",
  },
];

export const CONTACT = {
  address: "Münster, Germany",
  phoneNo: "+49 157 3696 6402",
  email: "jerrynambalampara111@gmail.com",
};
