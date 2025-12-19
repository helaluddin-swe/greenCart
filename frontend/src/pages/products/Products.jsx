import React, { useState } from 'react'
import ProductCard from '../../components/ProductCard'
import { dummyProducts } from '../../assets/assets'


const Products = () => {
    const [products,setProducts]=useState(dummyProducts)

  return (
    <>
    <div className='mt-4 m-2'><h2 className='text-2xl uppercase font-bold text-gray-500'>All <span className='border-b-2 border-green-500'>Products</span></h2></div>
    <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 border m-1'>
        {products.map((item)=>(
            <ProductCard key={item.id} item={item}/>
        ))}
      
    </div>
     </>
  )
}

export default Products
