import styles from "./Intro.module.scss";
import photo from "./photo-placeholder.svg";

function Intro() {
  return (
    <section className={styles.intro} aria-labelledby="intro-title">
      <div className={styles.content}>
        <h2 id="intro-title" className={styles.title}>
          Hi, I’m a frontend developer.
        </h2>
        <p className={styles.description}>
          I’m learning frontend development and building web interfaces with React.
        </p>
        <div className={styles.links}>
          <a className={styles.primaryLink} href="#projects">
            View projects
          </a>
          <a className={styles.secondaryLink} href="#contact">
            Get in touch
          </a>
        </div>
      </div>
      <img className={styles.photo} src={photo} alt="Portrait" />
    </section>
  );
}

export default Intro;
