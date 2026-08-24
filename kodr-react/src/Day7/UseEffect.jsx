import React, { useEffect, useState } from 'react'
import axios from 'axios'

const UseEffect = () => {
    
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const getProducts = async () => {
            try {
                const res = await axios.get('https://fakestoreapi.com/products')
                setProducts(res.data)
            } catch (error) {
                console.log(error)
            } finally {
                setIsLoading(false)
            }
        }

        getProducts()
    }, [])
if(isLoading) return (<h1>Loading...</h1>)
  return (
    <div>
        {products.map((val) => {
            return <h1 className='p-4'>{val.title}</h1>
        })}
    </div>
  )
}

export default UseEffect