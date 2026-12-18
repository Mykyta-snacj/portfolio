import styles from "./TechStack.module.scss";

function TechStack() {
  return (
    <section className={styles.techStack} aria-labelledby="tech-stack-title">
      <h2 id="tech-stack-title" className={styles.title}>
        Tech stack
      </h2>

      <ul className={styles.list}>
        <li className={styles.tech}>HTML</li>
        <li className={styles.tech}>CSS</li>
        <li className={styles.tech}>Sass</li>
        <li className={styles.tech}>JavaScript</li>
        <li className={styles.tech}>TypeScript</li>
        <li className={styles.tech}>React</li>
        <li className={styles.tech}>Git</li>
      </ul>
    </section>
  );
}

export default TechStack;
