import React from 'react'
import banner_1 from "../assets/main_banner_bg.png"
import {ArrowRight} from "lucide-react"
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate=useNavigate()
  return (
   
    <div className='relative h-100'>
      <img src={banner_1} alt="benner" loading='lazy' className='absolute h-90 w-full ' />
    
    <div className='absolute mt-30 mx-20'> 
        <h3 className='text-4xl max-w-xs font-extrabold font-serif'>Freshness You Can Trust, Savings You will Love! </h3>
        <div className='flex gap-4 items-center'>
            <button className='bg-green-300 text-white hover:bg-green-400 p-2 rounded' onClick={()=>navigate("/products")}>Shop Now </button>
            <button className='flex'>Explore Deals <span ><ArrowRight className='hover:animate-pulse'/></span> </button>
        </div>
    </div>
    </div>

  )
}

export default Hero
