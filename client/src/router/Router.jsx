import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ProductDetails from '../pages/ProductDetails'
import Profile from '../pages/Profile'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import PrivateRoute from './PrivateRoute'
import Categories from '../pages/Categories'
import PaymentSuccess from '../pages/PaymentSuccess'

const Router = () => {
  return (
   <Routes >

    <Route element={<PrivateRoute />}>
        <Route path='/profile' element={<Profile />} />
        <Route path='/checkout' element={<Checkout />} />
    </Route>
    

     <Route path='/payment-success/:tranId' element={<PaymentSuccess />} />
     <Route path='/categories' element={<Categories />} />
     <Route path='/cart' element={<Cart />} />
     <Route path='/product-details' element={<ProductDetails />} />
     <Route path='/' element={<Home />} />
     <Route path='/login' element={<Login />} />
     <Route path='/register' element={<Register />} />
   </Routes>
  )
}

export default Router