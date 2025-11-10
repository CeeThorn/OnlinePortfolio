import React from "react";
import {useEffect, useState} from "react";
import { demoLinks } from "../preview/demoLinks.js";
import { pictureLinks } from "../preview/pictureLinks.js";
import { useNavigate } from "react-router-dom"



export function Projects() {
  const navigate = useNavigate();
  const BASE_API_URL = "https://api.github.com/users/CeeThorn/repos";

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Fetch GitHub repos
    fetch(BASE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        // Sort repos by last updated date (newest first)
        const sorted = [...data].sort(
          (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
        );

        setProjects(sorted); // Save sorted repos into state
      })
      .catch((err) => console.error("Error fetching repos:", err));
  }, []);

  return (
    <div style={{ padding: "1rem" }}>
      <h2>My GitHub Projects</h2>
      <header>
        <button onClick={() => navigate("/")}>Back</button>
      </header>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1rem",
        }}
      >
        {/* map() loops over all repos */}
        {projects.map((project) => {
          const demo = demoLinks[project.name];
          const picture = pictureLinks[project.name];

          return (
            <div
              key={project.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "1rem",
              }}
            >
              <h3>{project.name}</h3>

              {/* Show demo iframe OR fallback image */}
              {demo ? (
                <iframe
                  src={demo}
                  title={project.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    borderRadius: "8px",
                    border: "none",
                  }}
                ></iframe>
              ) : picture ? (
                <img
                  src={picture}
                  alt={project.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "8px",
                  }}
                />
              ) : (
                <p>No preview available.</p>
              )}

              <a
                href={project.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
}