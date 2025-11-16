import React, {useRef, useEffect} from "react";
import { useNavigate } from "react-router-dom";

export function HomePage() {
  const navigate = useNavigate();
  const gifContainerRef = useRef(null);
  const mainObserverRef = useRef(null);



  
  useEffect(() => {
  const todoElements = document.querySelectorAll(".todo")
  const wordElements =  document.querySelectorAll(".todo")
  const gifContainerElement = gifContainerRef.current;
  const observer = new IntersectionObserver((entries) =>{
    entries.forEach((entry)=> {
      if (entry.isIntersecting){
        console.log(entry.target)
        entry.target.classList.add("show")
      } else {
        entry.target.classList.remove("show")
      }
    } )
  }, {});
  todoElements.forEach((element => observer.observe(element)))

  if(gifContainerElement) {
    const gifObserver = new IntersectionObserver(
      (entries) =>{
          entries.forEach((entry) => {
            if(entry.isIntersecting) {
              entry.target.classList.add("animate");

              setTimeout(() => {
                wordElements.forEach(word => {
                  word.classList.add('is-vanishing');
                });
               },   500);



              gifObserver.unobserve(entry.target);
            }
          });

      },
      {threshold: 0.5}
    );
    gifObserver.observe(gifContainerElement);
    mainObserverRef.current = gifObserver;
  } 
  return () => {
    todoElements.forEach((element) => observer.unobserve(element));
      if (mainObserverRef.current && gifContainerElement) {
        mainObserverRef.current.unobserve(gifContainerElement);
  }
};

  }, []);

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

      <ul>
        <li className="todo word "> Cee's Online Portfolio</li>
     <li className="todo">
    <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        style={{ width: "900px", height: "900px" }}
        />
</li>
        <li className="todo word"> Welcome to My Page! Explore to See . . .</li>
        <p className="todo word"> Welcome to My Page! Explore to See Welcome to My Page! Explore to SeeWelcome to My Page! Explore to See
          Welcome to My Page! Explore to See Welcome to My Page! Explore to See Welcome to My Page! Explore to See </p>
         <li className="todo element">
    <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        style={{ width: "50px", height: "50px" }}
        />
</li>
        <li className="todo"> Todo 4</li>
        <li className="todo"> Todo 5</li>
        <li className="todo"> Todo 6</li>
        <li className="todo">
    <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        style={{ width: "50px", height: "50px" }}
        />
</li>
        <li className="todo"> Todo 8</li>
        <li className="todo loading"> Todo 9</li>
        <li className="todo"> Todo 10</li>
        <li className="todo"> Todo 1</li>
        <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 4</li>
        <li className="todo"> Todo 5</li>
        <li className="todo"> Todo 6</li>
        <li className="todo"> Todo 7</li>
        <li className="todo"> Todo 8</li>
        <li className="todo"> Todo 9</li>
        <li className="todo"> Todo 10</li>
        <li className="todo"> Todo 1</li>
        <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 4</li>
        <li className="todo"> Todo 5</li>
        <li className="todo"> Todo 6</li>
        <li className="todo"> Todo 7</li>
        <li className="todo"> Todo 8</li>
        <li className="todo"> Todo 9</li>
        <li className="todo gif-container animate">
    <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        className="base-gif"
        style={{ width: "50px", height: "50px" }}
        />
        <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        className="sliding-gif gif2"
        style={{ width: "50px", height: "50px" }}
        />
        <img  
        src="public/home/vash.gif" 
        alt="Vash the Stampede GIF"
        className="sliding-gif gif3"
        style={{ width: "50px", height: "50px" }}
        />

</li>
        <li className="todo"> Todo 1</li>
       <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 3</li>
        <li className="todo"> Todo 4</li>
        <li className="todo"> Todo 5</li>
        <li className="todo"> Todo 6</li>
        <li className="todo"> Todo 7</li>
        <li className="todo"> Todo 8</li>
        <li className="todo"> Todo 9</li>
        <li className="todo"> Todo 10</li>
        <li className="todo"> Todo 1</li>
      </ul>

    
      
    </div>
  );
}