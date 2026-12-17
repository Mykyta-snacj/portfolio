import styles from "./App.module.scss";
import Header from "./components/Header";

function App() {
  return (
    <main id="home" className={styles.portfolio}>
      <Header />

      <section className={`${styles.block} ${styles.intro}`}>
        <h2>intro</h2>
      </section>

      <section className={`${styles.block} ${styles.techStack}`}>
        <h2>tech stack</h2>
      </section>

      <section id="projects" className={`${styles.block} ${styles.projects}`}>
        <h2>projects</h2>
      </section>

      <section id="about" className={`${styles.block} ${styles.about}`}>
        <h2>about</h2>
      </section>

      <section className={`${styles.block} ${styles.experience}`}>
        <h2>experience</h2>
      </section>

      <section id="contact" className={`${styles.block} ${styles.contact}`}>
        <h2>contact</h2>
      </section>

      <footer className={`${styles.block} ${styles.footer}`}>
        <h2>footer</h2>
      </footer>
    </main>
  );
}

export default App;
