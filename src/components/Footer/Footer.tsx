import styles from "./Footer.module.scss";

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>© {new Date().getFullYear()} Mykyta</p>
      <button className={styles.link} type="button" onClick={() => window.scrollTo(0, 0)}>
        Back to top ↑
      </button>
    </footer>
  );
}

export default Footer;
