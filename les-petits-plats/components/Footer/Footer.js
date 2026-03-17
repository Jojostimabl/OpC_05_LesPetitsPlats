import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>Copyright {"\u00A9"} {new Date().getFullYear()} - Les Petits Plats</p>
    </footer>
  );
}
