import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/HOme'
import About from '../pages/About'
import Contact from '../pages/Contact'
import ProtectedRoutes from './ProtectedRoutes'

const AppRoutes = () => {
    return (
        <Routes>
            <Route path='/home'
                element={<ProtectedRoutes>
                    <Home />
                </ProtectedRoutes>} />

            <Route path='/about'
                element={<ProtectedRoutes>
                    <About />
                </ProtectedRoutes>} />

            <Route path='/contact'
                element={<ProtectedRoutes>
                    <Contact />
                </ProtectedRoutes>} />
        </Routes>
    )
}

export default AppRoutes