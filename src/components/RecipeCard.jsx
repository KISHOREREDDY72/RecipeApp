import React, { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";
import { useNavigate } from "react-router-dom";

export default function RecipeCard({ recipe, index }) {
  const { deleteRecipe, setEditIndex } = useContext(RecipeContext);
  const navigate = useNavigate();

  const handleEdit = () => {
    setEditIndex(index);
    navigate("/add");
  };

  return (
    <div className="card">
      <h3 className="card-title">{recipe.title}</h3>
      <span className="badge">{recipe.category}</span>
      <p className="card-desc">{recipe.description}</p>

      <div className="btn-group">
        <button className="edit-btn" onClick={handleEdit}>Edit</button>
        <button className="delete-btn" onClick={() => deleteRecipe(index)}>Delete</button>
      </div>
    </div>
  );
}