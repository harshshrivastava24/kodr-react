// import React, { useContext } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import { useContext } from 'react'
import { DataContext } from './context/DataStore'
import Cart from './components/Cart'

const App = () => {
  const {isHome} = useContext(DataContext)

  return (
    <div>
      <Navbar/>
      {
        isHome? <Home/>: <Cart/>
      }
    </div>
  )
}

export default App