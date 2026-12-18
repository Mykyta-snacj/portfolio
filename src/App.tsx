//styles
import styles from "./App.module.scss";

//components
import Header from "./components/Header/Header";
import Intro from "./components/Intro/Intro";

function App() {
  return (
    <main className={styles.page}>
      <div className={styles.window}>
        <div className={styles.windowBar}>
          <div className={styles.windowLights} aria-hidden="true">
            <span className={styles.lightRed} />
            <span className={styles.lightYellow} />
            <span className={styles.lightGreen} />
          </div>
          <h1 className={styles.windowTitle}>MY PORTFOLIO</h1>
          <div />
        </div>

        <div id="home" className={styles.portfolio}>
          <Header />

          <Intro />

          <section className={`${styles.block} ${styles.techStack}`}>
            <h2>tech stack</h2>
          </section>

          <section
            id="projects"
            className={`${styles.block} ${styles.projects}`}
          >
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
        </div>
      </div>
    </main>
  );
}

export default App;
