import React, { useContext } from 'react'
import { DataContext } from '../context/DataStore'
import ProductCard from './ProductCard'

const Home = () => {
    let {data, added} = useContext(DataContext)
  return (
    <div className='grid grid-cols-4 gap-6 mt-6 px-10'>
        {data.map((val) => {
            let isInCart = added.find((elem) => elem.id === val.id)
            console.log(isInCart)
           return <ProductCard product = {val} isInCart = {isInCart}/>
        })}
    </div>
  )
}

export default Home