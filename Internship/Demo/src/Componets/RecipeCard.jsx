import React from "react";
import styles from "./RecipeCard.module.css";

const RecipeCard = ({ recipe }) => {
  return (
    <div className={styles.card}>
      <img src={recipe.image} alt={recipe.name} className={styles.image} />
      <div className={styles.content}>
        <h2 className={styles.title}>{recipe.name}</h2>

        <div className={styles.tags}>
          {recipe.tags.map((tag, index) => (
            <span key={index} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        <p className={styles.details}>
          Cuisine: <strong>{recipe.cuisine}</strong> | Difficulty:{" "}
          <strong>{recipe.difficulty}</strong>
        </p>
        <p className={styles.details}>
          Prep Time: <strong>{recipe.prepTimeMinutes} min</strong> | Cook Time:{" "}
          <strong>{recipe.cookTimeMinutes} min</strong>
        </p>

        <div className={styles.rating}>
          ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
        </div>

        <div className={styles.instructions}>
          <strong>Instructions:</strong>
          <ol>
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>

        <div className={styles.footer}>
          <span>Calories: {recipe.caloriesPerServing} kcal</span>
          <span>Servings: {recipe.servings}</span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
