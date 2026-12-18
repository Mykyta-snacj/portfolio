//styles
import styles from "./App.module.scss";

//components
import Header from "./components/Header/Header";
import Intro from "./components/Intro/Intro";
import TechStack from "./components/TechStack/TechStack";
import Projects from "./components/Projects/Projects";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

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

          <TechStack />

          <Projects />

          <About />
          <Experience />
          <Contact />

          <Footer />
        </div>
      </div>
    </main>
  );
}

export default App;
