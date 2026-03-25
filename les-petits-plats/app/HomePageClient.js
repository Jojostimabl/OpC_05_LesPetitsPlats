"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import FilterBar from "@/components/FilterBar/FilterBar";
import { useSearch } from "@/components/SearchProvider/SearchProvider";
import data from "@/data/recipes.json";
import {
  normalizeValue,
  parseListParam,
  recipeMatchesMainSearch,
} from "@/lib/recipeSearch";

export default function HomePageClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { searchQuery } = useSearch();

  const selectedIngredients = useMemo(
    () => parseListParam(searchParams.get("ingredients")),
    [searchParams]
  );
  const selectedAppliance = useMemo(
    () => parseListParam(searchParams.get("appliances")),
    [searchParams]
  );
  const selectedUstensils = useMemo(
    () => parseListParam(searchParams.get("ustensils")),
    [searchParams]
  );

  const updateUrl = ({
    ingredients = selectedIngredients,
    appliances = selectedAppliance,
    ustensils = selectedUstensils,
  }) => {
    const params = new URLSearchParams();

    if (ingredients.length) params.set("ingredients", ingredients.join(","));
    if (appliances.length) params.set("appliances", appliances.join(","));
    if (ustensils.length) params.set("ustensils", ustensils.join(","));

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  const addFilterValue = (selectedValues, key, value) => {
    const normalizedValue = normalizeValue(value);
    const next = selectedValues.includes(normalizedValue)
      ? selectedValues
      : [...selectedValues, normalizedValue];

    updateUrl({ [key]: next });
  };

  const removeFilterValue = (selectedValues, key, value) => {
    const next = selectedValues.filter((item) => item !== value);

    updateUrl({ [key]: next });
  };

  const handleAddIngredient = (value) => {
    addFilterValue(selectedIngredients, "ingredients", value);
  };

  const handleRemoveIngredient = (value) => {
    removeFilterValue(selectedIngredients, "ingredients", value);
  };

  const handleAddAppliance = (value) => {
    addFilterValue(selectedAppliance, "appliances", value);
  };

  const handleRemoveAppliance = (value) => {
    removeFilterValue(selectedAppliance, "appliances", value);
  };

  const handleAddUstensil = (value) => {
    addFilterValue(selectedUstensils, "ustensils", value);
  };

  const handleRemoveUstensil = (value) => {
    removeFilterValue(selectedUstensils, "ustensils", value);
  };

  const normalizedQuery = normalizeValue(searchQuery);

  const filteredRecipes = data.filter((recipe) => {
    const recipeIngredients = recipe.ingredients.map((item) =>
      normalizeValue(item.ingredient)
    );
    const recipeAppliance = normalizeValue(recipe.appliance);
    const recipeUstensils = recipe.ustensils.map(normalizeValue);

    const matchesIngredients = selectedIngredients.every((ingredient) =>
      recipeIngredients.includes(ingredient)
    );

    const matchesAppliance = selectedAppliance.every(
      (appliance) => recipeAppliance === appliance
    );

    const matchesUstensils = selectedUstensils.every((ustensil) =>
      recipeUstensils.includes(ustensil)
    );

    return (
      matchesIngredients &&
      matchesAppliance &&
      matchesUstensils &&
      (normalizedQuery.length > 2
        ? recipeMatchesMainSearch(recipe, normalizedQuery)
        : true)
    );
  });

  return (
    <div className={styles.page}>
      <section className={styles.catalog}>
        <h2 className={styles.visuallyHidden}>Catalogue des recettes</h2>
        <FilterBar
          data={filteredRecipes}
          selectedIngredients={selectedIngredients}
          onAddIngredient={handleAddIngredient}
          onRemoveIngredient={handleRemoveIngredient}
          selectedAppliance={selectedAppliance}
          onAddAppliance={handleAddAppliance}
          onRemoveAppliance={handleRemoveAppliance}
          selectedUstensils={selectedUstensils}
          onAddUstensil={handleAddUstensil}
          onRemoveUstensil={handleRemoveUstensil}
          recipeNumber={filteredRecipes.length}
        />

        {filteredRecipes.length === 0 && normalizedQuery.length > 2 ? (
          <p className={styles.emptyState}>
            Aucune recette ne contient &quot;{searchQuery}&quot;, vous pouvez chercher
            &nbsp;&quot;tarte aux pommes&quot;, &quot;poisson&quot;, etc.
          </p>
        ) : (
          <div className={styles.recipeGrid}>
            {filteredRecipes.map((recipe) => (
              <Link
                href={`/recipes/${recipe.slug}`}
                key={recipe.id}
                className={styles.card}
              >
                <RecipeCard
                  id={recipe.id}
                  name={recipe.name}
                  image={recipe.image}
                  ingredients={recipe.ingredients}
                  time={recipe.time}
                  description={recipe.description}
                />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
