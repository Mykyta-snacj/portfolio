import { Link } from "react-router";
import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      <Link className={styles.brand} to="/">
        MYKYTA
      </Link>

      <nav className={styles.navigation}>
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
      </nav>

      <a className={styles.github} href="https://github.com/" target="_blank">
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

export default Header;
