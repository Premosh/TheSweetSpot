import { useState } from 'react'
import ProductCard from './components/ProductCard.jsx'
import NavBar from './components/NavBar'
import './App.css'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from '../pages/Home.jsx'
import Login from '../pages/Login.jsx'
import Signup from '../pages/Signup.jsx'

const router = createBrowserRouter([
  { 
    path: '/', 
    element: <><Home /></>
  },
  { 
    path: '/login', 
    element: <><Login /></>
  },
  { 
    path: '/signup', 
    element: <><Signup /></>
  },
  {
    path: '/verify-email',
    element: <><h1>Verify Email</h1></>
  }
])

function App() {
  return(
    <RouterProvider router={router} />
  )
}

export default App
