import { useRef } from "react";
import styles from "./ProjectCard.module.scss";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
  github?: string;
};

function ProjectCard({
  title,
  description,
  technologies,
  image,
  link,
  github,
}: ProjectCardProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <article className={styles.card}>
      <button
        className={styles.cardButton}
        type="button"
        onClick={() => dialog.current?.showModal()}
      >
        <img className={styles.image} src={image} alt="" />
        <span className={styles.content}>
          <span className={styles.title}>{title}</span>
          <span className={styles.description}>{description}</span>
          <span className={styles.technologies}>
            {technologies.map((technology) => (
              <span className={styles.technology} key={technology}>
                {technology}
              </span>
            ))}
          </span>
          <span className={styles.link}>View details →</span>
        </span>
      </button>

      <dialog
        ref={dialog}
        className={styles.modal}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <div className={styles.modalHeader}>
            <h2>{title}</h2>
            <button type="button" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </div>
          <img
            className={styles.image}
            src={image}
            alt={`Preview of ${title}`}
          />
          <div className={styles.modalBody}>
            <p className={styles.description}>{description}</p>
            <div className={styles.technologies}>
              {technologies.map((technology) => (
                <span className={styles.technology} key={technology}>
                  {technology}
                </span>
              ))}
            </div>
            <div className={styles.modalLinks}>
              {link && (
                <a href={link} target="_blank">
                  Website ↗
                </a>
              )}
              {github && (
                <a href={github} target="_blank">
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
}

export default ProjectCard;
