// import React from 'react'
import { createBrowserRouter, RouterProvider} from 'react-router'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import HomePage from '../pages/HomePage'
import AboutPage from '../pages/AboutPage'
import AuthLayout from '../layouts/AuthLayout'
import MainLayout from '../layouts/MainLayout'
import ProductPage from '../pages/ProductPage'
import getData from '../api/getData'

const AppRoutes = () => {
    let router = createBrowserRouter([
        {
            path: '/',
            element: <AuthLayout />,
            children: [
                {
                    path: '',
                    element: <LoginPage />
                },
                {
                    path: 'register',
                    element: <RegisterPage />
                }
            ]
        },
        {
            path: '/main',
            element: <MainLayout/>,
            children: [
                {
                    path: '',
                    element: <HomePage/>
                },
                {
                    path: 'about',
                    element: <AboutPage/>
                },
                {
                    path: 'product',
                    loader: getData,
                    hydrateFallbackElement: <div>Loading...</div>,
                    element: <ProductPage/>
                }
            ]
        }
    ])
    return (
        <RouterProvider router={router} />
    )
}

export default AppRoutes