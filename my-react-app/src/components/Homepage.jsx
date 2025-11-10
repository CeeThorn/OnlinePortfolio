import React from "react";
import { useNavigate } from "react-router-dom";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div>
      <header style={{ display: "flex", gap: "1rem", padding: "1rem" }}>
        {/* Home */}
        <button onClick={() => navigate("/")}>Home</button>

        {/* About */}
        <button onClick={() => navigate("/about")}>About</button>

        {/* Projects */}
        <button onClick={() => navigate("/Projects")}>Projects</button>
      </header>

    
      
    </div>
  );
}