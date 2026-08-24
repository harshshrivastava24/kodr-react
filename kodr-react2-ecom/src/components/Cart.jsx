import React, { useContext } from 'react'
import { DataContext } from '../context/DataStore'
import ProductCard from './ProductCard'

const Cart = () => {

    const { added } = useContext(DataContext)
    console.log(added)

  return (
    <div>
        <h1>Your Cart</h1>
        <div className='grid grid-cols-4 gap-6 mt-6 px-10'>
            {added.map((val) => {
              return  <ProductCard product = {val}/>
            })}
        </div>
    </div>
  )
}

export default Cart