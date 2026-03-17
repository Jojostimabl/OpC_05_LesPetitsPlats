"use client";

import { useState } from "react";
import { useSearch } from "../SearchProvider/SearchProvider";
import styles from "./FilterBar.module.css";

const normalizeFilterValue = (value) =>
  (value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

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

  const { searchInput } = useSearch();
  const globalQuery = normalizeFilterValue(searchInput);

  const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

  const matchesGlobalSearch = (recipe) => {
    if (globalQuery.length < 3 ) return true;

    return (
      normalizeFilterValue(recipe.name).includes(globalQuery) ||
      normalizeFilterValue(recipe.description).includes(globalQuery) ||
        recipe.ingredients.some((item) =>
      normalizeFilterValue(item.ingredient).includes(globalQuery)
    ));
  };

  const availableRecipes = data.filter(matchesGlobalSearch);

  const ingredientOptions = [...new Set(
    availableRecipes.flatMap((recipe) =>
      recipe.ingredients.map((elt) => normalizeFilterValue(elt.ingredient))
    ),
  )]
    .filter((ing) => !selectedIngredients.includes(ing))
    .sort((a, b) => a.localeCompare(b, "fr"));

  const applianceOptions = [...new Set(
    availableRecipes.map((elt) => normalizeFilterValue(elt.appliance)),
  )]
    .filter((appl) => !selectedAppliance.includes(appl))
    .sort((a, b) => a.localeCompare(b, "fr"));

  const ustensilOptions = [...new Set(
    availableRecipes.flatMap((recipe) =>
      recipe.ustensils.map((elt) => normalizeFilterValue(elt))
    ),
  )]
    .filter((ust) => !selectedUstensils.includes(ust))
    .sort((a, b) => a.localeCompare(b, "fr"));

  const getFilteredOptions = (options, query) => {
    const normalizedQuery = normalizeFilterValue(query);

    if (!normalizedQuery) {
      return options;
    }

    return options.filter((option) =>
      normalizeFilterValue(option).includes(normalizedQuery)
    );
  };

  const renderTags = (values, removeHandler) => (
    values.length > 0 && (
      <div className={styles.tagsColumn}>
        {values.map((value) => (
          <span key={value} className={styles.tag}>
            <span>{capitalize(value)}</span>
            <button
              type="button"
              className={styles.tagRemove}
              aria-label={`Supprimer le filtre ${capitalize(value)}`}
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
      <div className={styles.filterGroup}>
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
                  {capitalize(option)}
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
      <div className={styles.filters}>
        {renderFilterField({
          fieldKey: "ingredients",
          label: "Ingredients",
          query: ingredientQuery,
          setQuery: setIngredientQuery,
          options: ingredientOptions,
          addHandler: onAddIngredient,
          selectedValues: selectedIngredients,
          removeHandler: onRemoveIngredient,
        })}

        {renderFilterField({
          fieldKey: "appliances",
          label: "Appareils",
          query: applianceQuery,
          setQuery: setApplianceQuery,
          options: applianceOptions,
          addHandler: onAddAppliance,
          selectedValues: selectedAppliance,
          removeHandler: onRemoveAppliance,
        })}

        {renderFilterField({
          fieldKey: "ustensils",
          label: "Ustensiles",
          query: ustensilQuery,
          setQuery: setUstensilQuery,
          options: ustensilOptions,
          addHandler: onAddUstensil,
          selectedValues: selectedUstensils,
          removeHandler: onRemoveUstensil,
        })}
      </div>

      <p className={styles.count}>{recipeNumber} recettes</p>
    </div>
  );
}
