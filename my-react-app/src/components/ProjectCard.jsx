//src/components/Projects.jsx
import React from "react";
import {useEffect, useState} from "react";
import { demoLinks } from "../preview/demoLinks.js";
import { pictureLinks } from "../preview/pictureLinks.js";
import { useNavigate } from "react-router-dom"
import { PictureSlideshow } from "./PictureSlideshow";

//review project b4 i go on too the next one and b4 i push to Github

export function Projects() {
  const navigate = useNavigate();
  const BASE_API_URL = "https://api.github.com/users/CeeThorn/repos";

  
  const [description, setDescription] = useState([]);

  useEffect(() => {
    // Fetch GitHub repos
    fetch(BASE_API_URL)
      .then((res) => res.json())
      .then((data) => {
        // Sort repos by last updated date (newest first)
        const sorted = [...data].sort(
          (a, b) => new Date(b.updated_at) - new Date(a.updated_at)
        );
        

        setDescription(sorted); // Save sorted repos into state
       
      })
      .catch((err) => console.error("Error fetching repos:", err));
  }, []);

  return (
        <div className="project-card">
            <div className="project-view">
                <h3>{repoName}</h3>
                {/*  */}
            </div>
            <div className="project-details">
                {/* Display the fetched description */}
                <p>{description}</p>
                <a href={`https://github.com/${owner}/${repoName}`} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                </a>
            </div>
        </div>
    );
}