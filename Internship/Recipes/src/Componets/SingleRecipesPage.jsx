// pages/SingleRecipePage.jsx
import React, { useEffect, useState } from "react";
import { getSingleRecipe } from "../services/recipesApi";

const SingleRecipePage = ({ recipeId }) => {
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    getSingleRecipe(recipeId).then((data) => setRecipe(data));
  }, [recipeId]);

  return (
    <div>
      {recipe ? (
        <>
          <h1>{recipe.name}</h1>
          <img
            src={recipe.image}
            alt={recipe.name}
            style={{ width: "300px" }}
          />
          <p>{recipe.instructions}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default SingleRecipePage;
