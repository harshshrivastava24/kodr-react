import React, { useContext } from 'react'
import Home from './Home'
import MyStore, { StoreContext } from '../context/MyStore'


const Auth = () => {
    let data = useContext(StoreContext)
    console.log(data)
  return (
   <>
   <div>Auth</div>
   <Home/>
   </>
  )
}

export default Auth
