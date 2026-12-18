import styles from "./Experience.module.scss";

function Experience() {
  return (
    <section className={styles.experience}>
      <h2 className={styles.title}>Experience</h2>
      <ul className={styles.list}>
        <li className={styles.item}>
          <h3 className={styles.itemTitle}>Portfolio development</h3>
          <p className={styles.note}>React, TypeScript, Sass</p>
        </li>
        <li className={styles.item}>
          <h3 className={styles.itemTitle}>Frontend studies</h3>
          <p className={styles.note}>HTML, CSS, JavaScript</p>
        </li>
      </ul>
    </section>
  );
}

export default Experience;
