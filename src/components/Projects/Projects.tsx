import ProjectCard from "../ProjectCard/ProjectCard";
import styles from "./Projects.module.scss";
import portfolioPreview from "./portfolio-preview.svg";
import tasksPreview from "./tasks-preview.svg";
import weatherPreview from "./weather-preview.svg";

function Projects() {
  return (
    <section id="projects" className={styles.projects} aria-labelledby="projects-title">
      <h2 id="projects-title" className={styles.title}>
        Projects
      </h2>

      <div className={styles.cards}>
        <ProjectCard
          title="Portfolio Website"
          description="A responsive portfolio built with React."
          technologies={["React", "TypeScript", "Sass"]}
          image={portfolioPreview}
          link="#home"
        />
        <ProjectCard
          title="Task Manager"
          description="A simple app for organizing daily tasks."
          technologies={["React", "TypeScript"]}
          image={tasksPreview}
        />
        <ProjectCard
          title="Weather App"
          description="A weather interface for checking the forecast."
          technologies={["JavaScript", "CSS"]}
          image={weatherPreview}
        />
      </div>
    </section>
  );
}

export default Projects;
