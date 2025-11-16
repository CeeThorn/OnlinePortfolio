//src/component/PictureSlideshow
import { useState, useEffect } from "react";

/**
 * 
 * @typedef {object} PictureSlideshowProps
 * @property {string[]} images 
 * @property {boolean} isActive
 */

/**
 * 
 * @param {PictureSlideshowProps} props
 */
//interafce in typescript - way to get same result but JS above
//interface PictureSlideshowProps {
 //images: string[];
 // isActive: boolean; // We need to know if this slideshow is the active one
//}

export const PictureSlideshow = ({
  images,
  isActive,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) {
    return null; //Replace with loading screen later
  }

  useEffect(() => {
    // Only run the slideshow if this card is active and there's more than one image
    if (isActive && images.length > 1) {
      const intervalId = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 3000); // Change image every 5 seconds

      // Clear the interval when the component unmounts or when it becomes inactive
      return () => clearInterval(intervalId);
    }
  }, [isActive, images.length]); // Rerun effect if isActive changes

  return (
    <>
      {images.map((image, index) => (
        <img
          key={index}
          src={image}
          alt={`Project image ${index + 1}`}
         className={`slideshow-image ${index === currentIndex ? "active" : ""}`}
        
        />
      ))}
      {isActive && images.length > 1 && (
                 <div className="slide-counter">
                    {currentIndex + 1} / {images.length}
                </div>
            )}
            
            {/* Since this is a standalone file, we'll include the necessary styles
                to ensure the custom class names work as intended. */}
            <style>{`
                .slideshow-image {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: top;
                    
                    transition-property: opacity;
                    transition-duration: 1000ms; /* 1 second */
                    transition-timing-function: ease-in-out;
                    opacity: 0; 
                    z-index: 0;
                }

                .slideshow-image.active {
                    opacity: 1; 
                    z-index: 10;
                }
            `}</style>
        


    </>
  );
};
