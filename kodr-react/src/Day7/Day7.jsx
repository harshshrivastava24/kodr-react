import React, { useContext } from 'react'
// import UseEffect from './UseEffect'
import Auth from './components/Auth'
import MyStore, { StoreContext } from './context/MyStore'

const Day7 = () => {
     let data = useContext(StoreContext)
    console.log(data)
  return (
    // <UseEffect/>
    <Auth/>
  )
}

export default Day7