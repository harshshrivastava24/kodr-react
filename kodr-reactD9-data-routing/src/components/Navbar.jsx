// import React from 'react'
import { NavLink } from 'react-router'

const Navbar = () => {
  return (
    <nav className='flex justify-between px-10 py-4'>
        <h1>Logo</h1>
        <div className="links flex gap-6">
            <NavLink to={'/main'}>Home</NavLink>
            <NavLink to={'/main/about'}>About</NavLink>
            <NavLink to={'/main/product'}>Shop</NavLink>
        </div>
    </nav>
  )
}

export default Navbar