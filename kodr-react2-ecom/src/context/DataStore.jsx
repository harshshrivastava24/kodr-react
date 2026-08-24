import React, { createContext, useEffect, useState } from 'react'
import axios from 'axios'

export const DataContext = createContext()

const DataStore = ({children}) => {
  const [data, setData] = useState([])
  const [isHome, setIsHome] = useState(true)
  const [added, setAdded] = useState([])

  const addProducts = (product) => {
        

       setAdded(prev => [...prev, product])
    }

  useEffect(() => {
    const getData = async() => {
      let res = await axios('https://fakestoreapi.com/products')

      setData(res.data)
    }

    getData()
  }, [])
  return (
    <DataContext.Provider value={{data, setIsHome, isHome, addProducts, added}}>
      {children}
    </DataContext.Provider>
  )
}

export default DataStore