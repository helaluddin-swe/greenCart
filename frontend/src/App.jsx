import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home/Home'
import Products from './pages/products/Products'
import Cart from './pages/cart/Cart'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home/>}>
        {/* <Route index  element={<Products/>}/> */}
        <Route path='/products' element={<Products/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Route>
    </Routes>
  )
}

export default App
