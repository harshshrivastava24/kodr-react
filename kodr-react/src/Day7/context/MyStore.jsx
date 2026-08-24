import React, { createContext } from 'react'

export let StoreContext = createContext()

const MyStore = ({children}) => {

    let data = "Hello there!"
  return (
    <StoreContext.Provider value={data}>
        {children}
    </StoreContext.Provider>
  )
}

export default MyStore