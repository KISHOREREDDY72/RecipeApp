import React, { useContext, useState } from "react";
import { RecipeContext } from "../context/RecipeContext";
import RecipeCard from "../components/RecipeCard";

export default function Home() {
  const { recipes } = useContext(RecipeContext);
  const [filter, setFilter] = useState("");

  const filteredRecipes = recipes.filter((r) =>
    r.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="container">
      <input
        className="filter"
        placeholder="Filter by category"
        onChange={(e) => setFilter(e.target.value)}
      />

      <div className="grid">
        {filteredRecipes.map((recipe, index) => (
  <RecipeCard key={index} recipe={recipe} index={index} />
))}
        
      </div>
    </div>
  );
}