import React from "react";
import {useEffect, useState} from "react";
import { demoLinks } from "../preview/demoLinks.js";
import { pictureLinks } from "../preview/pictureLinks.js";
import { PictureSlideshow } from "./PictureSlideshow";

export function ExpandedProjectView ({ project, pictures, description, demo, onClose}) {

    const [isActive, setIsActive] = useState(false);
    const hasMultiplePictures = Array.isArray(pictures) && pictures.length > 1;

    useEffect (() => {

    setTimeout(() => setIsActive(true), 50);
    }, []);

    const handleClose = () => {
        setIsActive(false)
        setTimeout(onClose, 500)

    }




return (

    
        <div className={`expanded-overlay ${isActive ? 'is-active' : ''}`}>
            <button className="close-btn" onClick={handleClose}>&times; Close</button>

            <div className="expanded-container">

                <div className="expanded-left">
                    <h3>{project.name}</h3>
                    
                    
                    {demo ? (
                        <iframe
                            src={demo}
                            title={project.name}
                            style={{
                                width: "100%",
                                height: "calc(100% - 40px)", 
                                borderRadius: "8px",
                                border: "none",
                            }}
                        ></iframe>
                    ) : pictures.length > 0 ? (
                        <div style={{ position: "relative", width: "100%", height: "calc(100% - 40px)" }}>
                            
                            {hasMultiplePictures ? (
                                <PictureSlideshow images={pictures} isActive={true} />
                            ) : (
                                
                                <img
                                    src={pictures[0]}
                                    alt={project.name}
                                    style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "8px" }}
                                />
                            )}
                        </div>
                    ) : (
                        <p>No preview available.</p>
                    )}
                </div>
                                          <div className="expanded-right">
                                          <p>{project.description}</p>

                </div>
            </div>


    </div>
);


}  