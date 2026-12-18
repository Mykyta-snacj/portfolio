import styles from "./Contact.module.scss";

function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <h2 className={styles.title}>Contact</h2>
      <p className={styles.text}>Find me on GitHub.</p>
      <a
        className={styles.link}
        href="https://github.com/Mykyta-snacj"
        target="_blank"
        rel="noreferrer"
      >
        GitHub ↗
      </a>
    </section>
  );
}

export default Contact;
