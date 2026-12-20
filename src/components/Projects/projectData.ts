import portfolioPreview from "./assets/portfolio-preview.svg";
import tasksPreview from "./assets/tasks-preview.svg";
import weatherPreview from "./assets/weather-preview.svg";

export const projects = [
  {
    title: "Portfolio Website",
    description: "A responsive portfolio built with React.",
    technologies: ["React", "TypeScript", "Sass"],
    image: portfolioPreview,
    link: import.meta.env.BASE_URL,
    github: "https://github.com/Mykyta-snacj/portfolio",
  },
  {
    title: "Task Manager",
    description: "A simple app for organizing daily tasks.",
    technologies: ["React", "TypeScript"],
    image: tasksPreview,
  },
  {
    title: "Weather App",
    description: "A weather interface for checking the forecast.",
    technologies: ["JavaScript", "CSS"],
    image: weatherPreview,
  },
];
