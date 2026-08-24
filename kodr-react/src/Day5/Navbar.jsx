import React from 'react'

const Navbar = ({setToggle}) => {
  return (
   <nav className='flex justify-between items-center px-8 py-4 bg-gray-500'>
        <h1>Logo</h1>
        <div className='flex gap-6'>
            <p>Home</p>
            <p>About</p>
        </div>
        <button className='p-2 bg-blue-700 text-white rounded-md' onClick={() => setToggle(true)}>Create User</button>
   </nav>
  )
}

export default Navbar