import React, { createContext, useState, useEffect } from "react";

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {

  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem("recipes");
    return saved ? JSON.parse(saved) : [];
  });

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  const addRecipe = (recipe) => {
    if (editIndex !== null) {
      const updated = [...recipes];
      updated[editIndex] = recipe;
      setRecipes(updated);
      setEditIndex(null);
    } else {
      setRecipes([...recipes, recipe]);
    }
  };

  const deleteRecipe = (index) => {
    setRecipes(recipes.filter((_, i) => i !== index));
  };

  return (
    <RecipeContext.Provider
      value={{ recipes, addRecipe, deleteRecipe, editIndex, setEditIndex }}
    >
      {children}
    </RecipeContext.Provider>
  );
};