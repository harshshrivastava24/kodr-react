import React, { useContext } from 'react'
import { DataContext } from '../context/DataStore'

const Navbar = () => {
  let {setIsHome} = useContext(DataContext)
  return (
    <nav className='flex justify-between px-8 py-4 bg-gray-500 text-white items-center'>
      <div className="logo">
        <img src="https://wallpaperaccess.com/full/484949.jpg" alt="" className='h-6 w-8 rounded-md object-cover' />
      </div>
        <div className="links flex gap-10">
          <button type="button" onClick={() => setIsHome(true)}>Home</button>
        <button type="button" onClick={() => setIsHome(false)}>Cart</button>
        </div>
        <div className="profile">
          <img src="https://static.vecteezy.com/system/resources/previews/002/318/271/original/user-profile-icon-free-vector.jpg" alt="error loding profile" className='h-5 w-5 rounded-2xl' />
        </div>
    </nav>
  )
}

export default Navbar