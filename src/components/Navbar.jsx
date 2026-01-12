import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Taste Book</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Recipe</Link>
      </div>
    </nav>
  );
}