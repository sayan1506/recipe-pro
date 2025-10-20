import React from 'react'
import MainRoutes from './Routing/MainRoutes'
import Navbar from './Components/Navbar'

const App = () => {
  return (
    <div className='w-screen min-h-screen bg-gray-500 p-5 text-white'>
      <Navbar />
      <MainRoutes/>
    </div>
  )
}

export default App
