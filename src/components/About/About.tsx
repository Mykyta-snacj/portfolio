import styles from "./About.module.scss";

function About() {
  return (
    <section id="about" className={styles.about}>
      <h2 className={styles.title}>About</h2>
      <p className={styles.text}>
        I’m Mykyta, a frontend developer in training. I enjoy turning designs
        into responsive interfaces and learning through projects with React.
      </p>
    </section>
  );
}

export default About;
