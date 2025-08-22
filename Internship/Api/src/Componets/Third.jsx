import React, { useState, useEffect } from "react";

const Third = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch the recipes when the component mounts
    fetch("https://dummyjson.com/recipes/search?q=salad")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data.recipes); // Assuming 'recipes' is the key for array
        setLoading(false); // Stop loading after fetching data
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1>Search Results for Samosa</h1>
      {loading ? (
        <p>Loading...</p>
      ) : recipes.length > 0 ? (
        <ul>
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <h2>{recipe.name}</h2>
              <img
                src={recipe.image}
                alt={recipe.name}
                style={{ width: "200px", height: "auto", borderRadius: "8px" }}
              />
              <p>Cooking Time: {recipe.cookTimeMinutes} mins</p>
              <p>Calories: {recipe.caloriesPerServing}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No recipes found.</p>
      )}
    </div>
  );
};

export default Third;
