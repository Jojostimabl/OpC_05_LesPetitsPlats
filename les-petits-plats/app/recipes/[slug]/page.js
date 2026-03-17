import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./page.module.css";
import data from "@/data/recipes.json";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const recipe = data.find((item) => item.slug === slug);

  if (!recipe) {
    return {
      title: "Recette non trouvee",
    };
  }

  return {
    title: recipe.name,
    description: recipe.name,
    openGraph: {
      title: recipe.name,
      description: recipe.name,
      images: [`/json-recipes/${recipe.image}`],
    },
  };
}

export default async function RecipeDetail({ params }) {
  const { slug } = await params;
  const recipe = data.find((item) => item.slug === slug);

  if (!recipe) {
    notFound();
  }

  const recipeSteps = recipe.description
    .split(". ")
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((sentence) => (sentence.endsWith(".") ? sentence : `${sentence}.`));

  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <div className={styles.visualColumn}>
          <div className={styles.imageFrame}>
            <Image
              className={styles.image}
              src={`/json-recipes/${recipe.image}`}
              alt={recipe.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>

        <article className={styles.contentColumn}>
          <h1 className={styles.title}>{recipe.name}</h1>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Temps de preparation</h2>
            <span className={styles.badge}>{recipe.time}min</span>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Ingredients</h2>
            <div className={styles.ingredientsGrid}>
              {recipe.ingredients.map((item) => (
                <div key={`${recipe.id}-${item.ingredient}`} className={styles.ingredientItem}>
                  <p className={styles.ingredientName}>{item.ingredient}</p>
                  <p className={styles.ingredientMeta}>
                    {[item.quantity, item.unit || item.unite].filter(Boolean).join(" ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Ustensiles necessaires</h2>
            <div className={styles.utilityGrid}>
              {recipe.ustensils.map((item) => (
                <div key={`${recipe.id}-${item}`} className={styles.ingredientItem}>
                  <p className={styles.ingredientName}>{item}</p>
                  <p className={styles.ingredientMeta}>1</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Appareils necessaires</h2>
            <div className={styles.utilityGrid}>
              <div className={styles.ingredientItem}>
                <p className={styles.ingredientName}>{recipe.appliance}</p>
                <p className={styles.ingredientMeta}>1</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Recette</h2>
            <ul className={styles.instructionsList}>
              {recipeSteps.map((step, index) => (
                <li key={`${recipe.id}-step-${index}`}>{step}</li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
}

export function generateStaticParams() {
  return data.map((recipe) => ({
    slug: recipe.slug,
  }));
}
