import React, { useState, useContext, useEffect } from "react";
import { RecipeContext } from "../context/RecipeContext";

export default function RecipeForm() {
  const { recipes, addRecipe, editIndex } = useContext(RecipeContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editIndex !== null) {
      const recipe = recipes[editIndex];
      setTitle(recipe.title);
      setCategory(recipe.category);
      setDescription(recipe.description);
    }
  }, [editIndex, recipes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    addRecipe({ title, category, description });
    setTitle("");
    setCategory("");
    setDescription("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Recipe Title"
        required
      />

      <input
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Category"
        required
      />

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        required
      />

      <button>
        {editIndex !== null ? "Update Recipe" : "Add Recipe"}
      </button>
    </form>
  );
}