// import React from 'react'
import axios from 'axios'
const getData = async() => {
    try {
        let res = await axios.get('https://fakestoreapi.com/products')
        console.log(res.data)
        return res.data

    } catch (error) {
        console.log(error)
    }
  
}

export default getData