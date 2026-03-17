import Image from "next/image";
import styles from "./RecipeCard.module.css";

export default function RecipeCard({id, name, image, ingredients, time, description}) {
    const displayedIngredients = ingredients.slice(0, 6);

    return (
      <article key={id} className={styles.card}>
        <div className={styles.media}>
          <Image
            className={styles.image}
            src={`/json-recipes/${image}`}
            alt={`Photo de la recette ${name}`}
            fill
            sizes="(max-width: 768px) 100vw, 490px"
          />
          <span className={styles.badge}>{time}min</span>
        </div>

        <div className={styles.content}>
          <div className={styles.body}>
            <h2 className={styles.title}>{name}</h2>
            <p className={styles.type}>Recette</p>
            <p className={styles.description}>{description}</p>
            <div className={styles.ingredientsBlock}>
              <h3 className={styles.ingredientsTitle}>Ingredients</h3>
              <div className={styles.ingredientsGrid}>
                {displayedIngredients.map((item) => (
                  <div key={`${id}-${item.ingredient}`} className={styles.ingredientItem}>
                    <p className={styles.ingredientName}>{item.ingredient}</p>
                    <p className={styles.ingredientMeta}>
                      {[item.quantity, item.unit || item.unite].filter(Boolean).join(" ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    );
}
