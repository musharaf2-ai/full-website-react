import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './Components/Navbar.jsx'
import Home from './Components/Home.jsx';
import Lesson from './Components/Lessons.jsx';
import About from './Components/About.jsx';
import Contact from './Components/Contact.jsx';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/lesson' element={<Lesson />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App
