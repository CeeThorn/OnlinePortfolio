import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import { HomePage } from './components/Homepage'
import { Projects } from './components/Projects'

function App() {

 

  

  return (
    <Routes>
      <Route path="/" element ={<HomePage />} />
      <Route path="/projects" element ={<Projects />} />
      {/* <Route path="/about" element={<About />} /> */}
      </Routes>

  );


      
}

export default App;
