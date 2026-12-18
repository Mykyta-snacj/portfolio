import styles from "./Footer.module.scss";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>© {new Date().getFullYear()} Mykyta</p>
      <a className={styles.link} href="#home">
        Back to top ↑
      </a>
    </footer>
  );
}

export default Footer;
