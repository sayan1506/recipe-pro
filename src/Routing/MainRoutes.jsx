import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from '../Pages/About'
import Recipes from '../Pages/Recipes'
import Home from '../Pages/Home'
import Create from '../Pages/Create'
import SingleRecipe from '../Pages/SingleRecipe'

const MainRoutes = () => {
  return (

    <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/recipes' element={<Recipes />}/>
        <Route path='/recipes/detail/:id' element={<SingleRecipe />}/>
        <Route path='/create-recipe' element={<Create />}/>
        <Route path='/about' element={<About />}/>
        
    </Routes>
  )
}

export default MainRoutes
