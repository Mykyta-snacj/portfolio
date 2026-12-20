import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import styles from "./App.module.scss";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import ProjectsPage from "./pages/ProjectsPage";

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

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

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <Footer />
        </div>
      </div>
    </main>
  );
}

export default App;
