import { Link } from "react-router";
import ProjectCard from "../ProjectCard/ProjectCard";
import { projects } from "./projectData";
import styles from "./Projects.module.scss";

type ProjectsProps = {
  showAll?: boolean;
};

function Projects({ showAll = false }: ProjectsProps) {
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className={styles.projects}>
      <h2 className={styles.title}>{showAll ? "All projects" : "Projects"}</h2>

      <div className={styles.cards}>
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>

      {!showAll && (
        <Link className={styles.more} to="/projects">
          More projects →
        </Link>
      )}
    </section>
  );
}

export default Projects;
