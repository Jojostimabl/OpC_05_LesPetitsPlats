'use client';

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import SearchBar from "../SearchBar/SearchBar";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const isRecipePage = pathname?.startsWith("/recipes/");
  const shouldHideHeader = !isHomePage && !isRecipePage;

  if (shouldHideHeader) {
    return null;
  }

  return (
    <header className={isHomePage ? styles.headerHero : styles.headerRecipe}>
      <div className={styles.logoRow}>
        <Link href="/" className={styles.logoLink}>
          <Image
            className={styles.logo}
            src="/logo/Logo.png"
            alt="Les Petits Plats"
            width={328}
            height={40}
            priority={isHomePage}
          />
        </Link>
      </div>
      {isHomePage && !isRecipePage && <SearchBar />}
    </header>
  );
}
