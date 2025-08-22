// services/recipesApi.js

const BASE_URL = "https://dummyjson.com/recipes";

export const getAllRecipes = async (limit = 10, skip = 0, sort = "") => {
  const response = await fetch(`${BASE_URL}?limit=${limit}&skip=${skip}&sort=${sort}`);
  return response.json();
};

export const getSingleRecipe = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return response.json();
};

export const searchRecipes = async (query) => {
  const response = await fetch(`${BASE_URL}/search?q=${query}`);
  return response.json();
};

export const getRecipesByTag = async (tag) => {
  const response = await fetch(`${BASE_URL}/tags/${tag}`);
  return response.json();
};

export const getAllTags = async () => {
  const response = await fetch(`${BASE_URL}/tags`);
  return response.json();
};

export const getRecipesByMealType = async (mealType) => {
  const response = await fetch(`${BASE_URL}/mealType/${mealType}`);
  return response.json();
};
