"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./page.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard";
import FilterBar from "@/components/FilterBar/FilterBar";
import { useSearch } from "@/components/SearchProvider/SearchProvider";
import data from "@/data/recipes.json";

const normalizeValue = (value) =>
  (value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const getParamValue = (value) => {
  if (Array.isArray(value)) {
    return value.join(",");
  }

  return value ?? "";
};

const parseListParam = (value) =>
  getParamValue(value)
    .split(",")
    .filter(Boolean)
    .map(normalizeValue);

export default function HomePageClient({ initialSearchParams }) {
  const ingredientParam = getParamValue(initialSearchParams?.ingredients);
  const applianceParam = getParamValue(initialSearchParams?.appliances);
  const ustensilParam = getParamValue(initialSearchParams?.ustensils);

  const [selectedIngredients, setSelectedIngredients] = useState(() =>
    parseListParam(ingredientParam)
  );
  const [selectedAppliance, setSelectedAppliance] = useState(() =>
    parseListParam(applianceParam)
  );
  const [selectedUstensils, setSelectedUstensils] = useState(() =>
    parseListParam(ustensilParam)
  );

  const router = useRouter();
  const pathname = usePathname();
  const { searchQuery } = useSearch();

  useEffect(() => {
    setSelectedIngredients(parseListParam(ingredientParam));
  }, [ingredientParam]);

  useEffect(() => {
    setSelectedAppliance(parseListParam(applianceParam));
  }, [applianceParam]);

  useEffect(() => {
    setSelectedUstensils(parseListParam(ustensilParam));
  }, [ustensilParam]);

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

  const handleAddIngredient = (value) => {
    const normalizedValue = normalizeValue(value);
    const next = selectedIngredients.includes(normalizedValue)
      ? selectedIngredients
      : [...selectedIngredients, normalizedValue];

    setSelectedIngredients(next);
    updateUrl({ ingredients: next });
  };

  const handleRemoveIngredient = (value) => {
    const next = selectedIngredients.filter((item) => item !== value);

    setSelectedIngredients(next);
    updateUrl({ ingredients: next });
  };

  const handleAddAppliance = (value) => {
    const normalizedValue = normalizeValue(value);
    const next = selectedAppliance.includes(normalizedValue)
      ? selectedAppliance
      : [...selectedAppliance, normalizedValue];

    setSelectedAppliance(next);
    updateUrl({ appliances: next });
  };

  const handleRemoveAppliance = (value) => {
    const next = selectedAppliance.filter((item) => item !== value);

    setSelectedAppliance(next);
    updateUrl({ appliances: next });
  };

  const handleAddUstensil = (value) => {
    const normalizedValue = normalizeValue(value);
    const next = selectedUstensils.includes(normalizedValue)
      ? selectedUstensils
      : [...selectedUstensils, normalizedValue];

    setSelectedUstensils(next);
    updateUrl({ ustensils: next });
  };

  const handleRemoveUstensil = (value) => {
    const next = selectedUstensils.filter((item) => item !== value);

    setSelectedUstensils(next);
    updateUrl({ ustensils: next });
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

    const matchesSearch =
      normalizedQuery === "" ||
      normalizeValue(recipe.name).includes(normalizedQuery) ||
      normalizeValue(recipe.description).includes(normalizedQuery) ||
      recipe.ingredients.some((item) =>
        normalizeValue(item.ingredient).includes(normalizedQuery)
      );

    return (
      matchesIngredients &&
      matchesAppliance &&
      matchesUstensils &&
      (normalizedQuery.length > 2 ? matchesSearch : true)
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
