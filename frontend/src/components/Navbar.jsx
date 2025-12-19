import React from 'react'
import { Link } from 'react-router-dom'
import Search from './Search'
import { ShoppingBag, ShoppingCart } from 'lucide-react'

const Navbar = () => {
  return (
    <div className='flex justify-around gap-2 list-none p-4 '>
      <li>Logo</li>
      <li>Home</li>
      <li><Link to={"/products"}>All Products</Link></li>
      <li><Search/></li>
      <li><ShoppingCart/></li>
      <li>Login</li>
      
    </div>
  )
}

export default Navbar
