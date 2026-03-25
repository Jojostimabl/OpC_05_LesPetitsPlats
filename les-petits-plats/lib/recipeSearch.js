export const normalizeValue = (value) =>
  (value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export const capitalizeValue = (value) =>
  value ? value.charAt(0).toUpperCase() + value.slice(1) : "";

export const getParamValue = (value) => {
  if (Array.isArray(value)) {
    return value.join(",");
  }

  return value ?? "";
};

export const parseListParam = (value) =>
  getParamValue(value)
    .split(",")
    .filter(Boolean)
    .map(normalizeValue);

export const recipeMatchesMainSearch = (recipe, normalizedQuery) => {
  if (!normalizedQuery) {
    return true;
  }

  return (
    normalizeValue(recipe.name).includes(normalizedQuery) ||
    normalizeValue(recipe.description).includes(normalizedQuery) ||
    recipe.ingredients.some((item) =>
      normalizeValue(item.ingredient).includes(normalizedQuery)
    )
  );
};

export const getUniqueOptions = (recipes, extractor, selectedValues) =>
  [...new Set(recipes.flatMap(extractor))]
    .filter((value) => !selectedValues.includes(value))
    .sort((a, b) => a.localeCompare(b, "fr"));
