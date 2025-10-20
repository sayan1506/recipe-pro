import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex  items-center justify-center gap-5'>
      <NavLink to="/" className={({isActive})=> isActive ? "text-red-300" : "text-blue-600"} >Home</NavLink>
      <NavLink to="/About" className={({isActive})=> isActive ? "text-red-300" : ""} >About</NavLink>
      <NavLink to="/Recipes" className={({isActive})=> isActive ? "text-red-300" : ""} >Recipe</NavLink>
      <NavLink to="/Create-recipe" className={({isActive})=> isActive ? "text-red-300": ""} > Create Recipe</NavLink>
    </div>
  )
}

export default Navbar
