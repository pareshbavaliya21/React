// components/RecipeCard.jsx
import React from "react";

const RecipeCard = ({ recipe }) => {
  return (
    <div style={styles.card}>
      <img src={recipe.image} alt={recipe.name} style={styles.image} />
      <h3>{recipe.name}</h3>
      <p>Cooking Time: {recipe.cookTimeMinutes} mins</p>
      <p>Calories: {recipe.caloriesPerServing}</p>
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
};

export default RecipeCard;
