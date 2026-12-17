import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="#home">
        YOUR NAME
      </a>

      <nav className={styles.navigation} aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>

      <a
        className={styles.github}
        href="https://github.com/"
        target="_blank"
        rel="noreferrer"
      >
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

export default Header;
