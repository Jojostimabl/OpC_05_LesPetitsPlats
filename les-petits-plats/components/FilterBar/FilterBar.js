"use client";

import { useEffect, useRef, useState } from "react";
import { useSearch } from "../SearchProvider/SearchProvider";
import styles from "./FilterBar.module.css";
import {
  capitalizeValue,
  getUniqueOptions,
  normalizeValue,
  recipeMatchesMainSearch,
} from "@/lib/recipeSearch";

export default function FilterBar({
  data,
  selectedIngredients,
  onAddIngredient,
  onRemoveIngredient,
  selectedAppliance,
  onAddAppliance,
  onRemoveAppliance,
  selectedUstensils,
  onAddUstensil,
  onRemoveUstensil,
  recipeNumber,
}) {
  const [ingredientQuery, setIngredientQuery] = useState("");
  const [applianceQuery, setApplianceQuery] = useState("");
  const [ustensilQuery, setUstensilQuery] = useState("");
  const [openField, setOpenField] = useState(null);
  const filtersRef = useRef(null);

  const { searchInput } = useSearch();
  const globalQuery = normalizeValue(searchInput);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (!filtersRef.current?.contains(event.target)) {
        setOpenField(null);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  const availableRecipes =
    globalQuery.length > 2
      ? data.filter((recipe) => recipeMatchesMainSearch(recipe, globalQuery))
      : data;

  const ingredientOptions = getUniqueOptions(
    availableRecipes,
    (recipe) => recipe.ingredients.map((item) => normalizeValue(item.ingredient)),
    selectedIngredients
  );

  const applianceOptions = getUniqueOptions(
    availableRecipes,
    (recipe) => [normalizeValue(recipe.appliance)],
    selectedAppliance
  );

  const ustensilOptions = getUniqueOptions(
    availableRecipes,
    (recipe) => recipe.ustensils.map((item) => normalizeValue(item)),
    selectedUstensils
  );

  const getFilteredOptions = (options, query) => {
    const normalizedQuery = normalizeValue(query);

    if (!normalizedQuery) {
      return options;
    }

    return options.filter((option) =>
      normalizeValue(option).includes(normalizedQuery)
    );
  };

  const renderTags = (values, removeHandler) => (
    values.length > 0 && (
      <div className={styles.tagsColumn}>
        {values.map((value) => (
          <span key={value} className={styles.tag}>
            <span>{capitalizeValue(value)}</span>
            <button
              type="button"
              className={styles.tagRemove}
              aria-label={`Supprimer le filtre ${capitalizeValue(value)}`}
              onClick={() => removeHandler(value)}
            >
              &times;
            </button>
          </span>
        ))}
      </div>
    )
  );

  const renderFilterField = ({
    fieldKey,
    label,
    query,
    setQuery,
    options,
    addHandler,
    selectedValues,
    removeHandler,
  }) => {
    const filteredOptions = getFilteredOptions(options, query);
    const isOpen = openField === fieldKey;

    return (
      <div key={fieldKey} className={styles.filterGroup}>
        <div className={styles.inputWrapper}>
          <input
            type="text"
            value={query}
            className={styles.filterInput}
            placeholder={label}
            aria-label={`Filtrer par ${label.toLowerCase()}`}
            onFocus={() => setOpenField(fieldKey)}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpenField(fieldKey);
            }}
            onBlur={() => {
              window.setTimeout(() => setOpenField((prev) => (prev === fieldKey ? null : prev)), 120);
            }}
          />
          <button
            type="button"
            className={styles.inputChevron}
            aria-label={isOpen ? `Refermer ${label}` : `Ouvrir ${label}`}
            aria-expanded={isOpen}
            onMouseDown={(event) => {
              event.preventDefault();
              setOpenField((prev) => (prev === fieldKey ? null : fieldKey));
            }}
          >
            v
          </button>
        </div>

        {isOpen && filteredOptions.length > 0 && (
          <ul className={styles.optionsList} role="listbox" aria-label={label}>
            {filteredOptions.map((option) => (
              <li key={option}>
                <button
                  type="button"
                  className={styles.optionButton}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    addHandler(option);
                    setQuery("");
                    setOpenField(fieldKey);
                  }}
                >
                  {capitalizeValue(option)}
                </button>
              </li>
            ))}
          </ul>
        )}

        {renderTags(selectedValues, removeHandler)}
      </div>
    );
  };

  return (
    <div className={styles.toolbar}>
      <div className={styles.filters} ref={filtersRef}>
        {[
          {
            fieldKey: "ingredients",
            label: "Ingredients",
            query: ingredientQuery,
            setQuery: setIngredientQuery,
            options: ingredientOptions,
            addHandler: onAddIngredient,
            selectedValues: selectedIngredients,
            removeHandler: onRemoveIngredient,
          },
          {
            fieldKey: "appliances",
            label: "Appareils",
            query: applianceQuery,
            setQuery: setApplianceQuery,
            options: applianceOptions,
            addHandler: onAddAppliance,
            selectedValues: selectedAppliance,
            removeHandler: onRemoveAppliance,
          },
          {
            fieldKey: "ustensils",
            label: "Ustensiles",
            query: ustensilQuery,
            setQuery: setUstensilQuery,
            options: ustensilOptions,
            addHandler: onAddUstensil,
            selectedValues: selectedUstensils,
            removeHandler: onRemoveUstensil,
          },
        ].map(renderFilterField)}
      </div>

      <p className={styles.count}>{recipeNumber} recettes</p>
    </div>
  );
}
