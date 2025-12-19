import React from 'react'
import Products from '../products/Products'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import Category from '../../components/Category'
import Hero from '../../components/Hero'

const Home = () => {
  return (
    <div className='h-screen mx-20'>
     <Navbar/>
     <Hero/>
     <Category/>
     <Outlet/>
    <Footer/>
     
    </div>
  )
}

export default Home
