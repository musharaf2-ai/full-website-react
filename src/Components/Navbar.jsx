import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function Navbar() {

  const [open, setOpen] = useState(false)

  function handleClick() {
    setOpen(!open);
  }

  return (
    <div className='navbar flex justify-between items-center p-5'>
      <div className='flex items-center md:ps-14'>
        <img src="/logo.svg" alt="" className='h-10 w-10' />
        
        <ul className='hidden md:flex justify-between items-center gap-10 font-semi-bold ps-16'>
          <li className='hover:text-gray-500'><Link to='/'>Home</Link></li>
          <li className='hover:text-gray-500'><Link to='/lesson'>Lesson</Link></li>
          <li className='hover:text-gray-500'><Link to='/about'>About</Link></li>
          <li className='hover:text-gray-500'><Link to='/contact'>Contact</Link></li>
        </ul>
      </div>
      
      <button className='bg-black text-white rounded-full p-3 me-10 hidden md:block '>Get Started</button>

      
      
      <button
        className="md:hidden flex flex-col justify-center items-center ml-4"
        onClick={handleClick}
        
      >
        <span className="block w-6 h-0.5 bg-black mb-1"></span>
        <span className="block w-6 h-0.5 bg-black mb-1"></span>
        <span className="block w-6 h-0.5 bg-black"></span>
      </button>


      
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md z-50 md:hidden">
          <ul className="flex flex-col ps-4 gap-6 py-6 font-bold">
            <li className='hover:text-gray-500'><Link to='/' onClick={() => setOpen(false)}>Home</Link></li>
            <li className='hover:text-gray-500'><Link to='/lesson' onClick={() => setOpen(false)}>Lesson</Link></li>
            <li className='hover:text-gray-500'><Link to='/about' onClick={() => setOpen(false)}>About</Link></li>
            <li className='hover:text-gray-500'><Link to='/contact' onClick={() => setOpen(false)}>Contact</Link></li>
            
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar;