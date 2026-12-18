import styles from "./ProjectCard.module.scss";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  link?: string;
};

function ProjectCard({
  title,
  description,
  technologies,
  image,
  link,
}: ProjectCardProps) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={image} alt={`Preview of ${title}`} />
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.technologies}>
          {technologies.map((technology) => (
            <li className={styles.technology} key={technology}>
              {technology}
            </li>
          ))}
        </ul>
        {link && (
          <a className={styles.link} href={link}>
            View project ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
