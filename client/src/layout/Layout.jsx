import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import CartBox from '../components/CartBox'
import { useSelector } from 'react-redux'

export const Layout = ({children}) => {


  return (
    <>
    <div className='relative'>
        <Header />
        {children}
        <Footer />
        <CartBox />
    </div>
    </>
  )
}
