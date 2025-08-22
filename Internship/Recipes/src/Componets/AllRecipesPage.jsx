// pages/AllRecipesPage.jsx
import React, { useEffect, useState } from "react";
import { getAllRecipes } from "../services/recipesApi";
import RecipesList from "./RecipesList";

const AllRecipesPage = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllRecipes(20, 0, "name").then((data) => {
      setRecipes(data.recipes);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h1>All Recipes</h1>
      {loading ? <p>Loading...</p> : <RecipesList recipes={recipes} />}
    </div>
  );
};

export default AllRecipesPage;
