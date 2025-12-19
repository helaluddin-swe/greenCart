import React, { useState } from 'react'

const ProductCard = ({item}) => {
    const [cart,setCart]=useState([])
    const addCart=()=>{
        setCart((prev)=>prev+1)
    }
    const removeCart=()=>{
        setCart((prev)=>prev-1)
    }

  return (
    <div className='border p-4 m-1 cursor-pointer bg-indigo-50 hover:bg-gray-200 shadow-md rounded-md justify-between items-center'>
        <div className='border'><img src={item.image} alt={item.name} className='object-cover h-full w-full hover:scale-110 '/></div>
      <h2 className='text-2xl font-bold'>{item.name}</h2>
      <button>star</button>
      <div className='flex text-cyan-300 justify-between gap-4 items-center'><p className='font-bold'>${item.price}</p> 
      <button  className='bg-cyan-100 text-gray-900 p-4 rounded-md font-semibold border-cyan-300 hover:bg-cyan-500'>Add </button></div>
    </div>
  )
}

export default ProductCard
