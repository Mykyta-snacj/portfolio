import { Link } from "react-router";
import styles from "./Intro.module.scss";
import photo from "./photo-placeholder.svg";

function Intro() {
  return (
    <section className={styles.intro}>
      <div className={styles.content}>
        <h2 className={styles.title}>
          Hi, I’m a frontend developer.
        </h2>
        <p className={styles.description}>
          I’m learning frontend development and building web interfaces with
          React.
        </p>
        <div className={styles.links}>
          <Link className={styles.primaryLink} to="/#projects">
            View projects
          </Link>
          <Link className={styles.secondaryLink} to="/#contact">
            Get in touch
          </Link>
        </div>
      </div>
      <img className={styles.photo} src={photo} alt="Portrait" />
    </section>
  );
}

export default Intro;
