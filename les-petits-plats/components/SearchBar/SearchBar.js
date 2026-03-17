"use client";

import styles from "./SearchBar.module.css";
import { useSearch } from "../SearchProvider/SearchProvider";

export default function SearchBar() {
  const { searchInput, setSearchInput } = useSearch();

  return (
    <div className={styles.heroContent}>
      <h1 className={styles.title}>
        DECOUVREZ NOS RECETTES
        <br />
        DU QUOTIDIEN, SIMPLES ET DELICIEUSES
      </h1>
      <div className={styles.searchBar} role="search">
        <input
          type="search"
          value={searchInput}
          onChange={(event) => setSearchInput(event.target.value)}
          placeholder="Rechercher une recette, un ingredient, ..."
          aria-label="Rechercher une recette ou un ingredient"
        />
        <button type="button" aria-label="Lancer la recherche">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M10.5 4a6.5 6.5 0 1 0 4.03 11.6l4.44 4.43 1.41-1.41-4.43-4.44A6.5 6.5 0 0 0 10.5 4Zm0 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </div>
    </div>
  );
} 
