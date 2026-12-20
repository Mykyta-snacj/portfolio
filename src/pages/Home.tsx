import Intro from "../components/Intro/Intro";
import TechStack from "../components/TechStack/TechStack";
import Projects from "../components/Projects/Projects";
import About from "../components/About/About";
import Experience from "../components/Experience/Experience";
import Contact from "../components/Contact/Contact";

function Home() {
  return (
    <>
      <Intro />
      <TechStack />

      <Projects />

      <About />
      <Experience />
      <Contact />
    </>
  );
}

export default Home;
