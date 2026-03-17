import Link from "next/link";
import Image from "next/image";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.page} data-not-found="true">
      <div className={styles.hero}>
        <Link href="/" className={styles.logoLink}>
          <Image
            className={styles.logo}
            src="/logo/Logo.png"
            alt="Les Petits Plats"
            width={328}
            height={40}
            priority
          />
        </Link>

        <div className={styles.content}>
          <p className={styles.code}>404 :(</p>
          <p className={styles.text}>La page que vous demandez est introuvable.</p>
        </div>
      </div>
    </section>
  );
}
