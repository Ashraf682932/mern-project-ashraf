import React from 'react'
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { logoutProcess } from '../service/redux/authSlice';
import { openCart } from '../service/redux/slices/cartSlice';

const Header = () => {

  const token = useSelector(state => state.auth.token)
  const user = useSelector(state => state.auth.user)
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logoutProcess())
  }

  const handleCart = () => {
    dispatch(openCart())
  }

  return (
    <div className='w-full h-[60px] bg-gray-700'>
       <div className='w-[80%] mx-auto flex items-center h-full gap-8'>
            {/* logo  */}
            <Logo />
            
            
            <div className='flex-1 flex justify-between'>
                {/* menu  */}
                <ul className='flex gap-3'>
                    <li> <Link className='text-white' to={'/'}>Home</Link> </li>
                    <li> <Link className='text-white' to={'/'}>Products</Link> </li>
                    <li> <Link className='text-white' to={'/categories'}>Categories</Link> </li>
                    <li> <button className='text-white cursor-pointer' onClick={handleCart}>Cart</button> </li>
                   
                </ul>

                {/* login  */}

                <ul className='flex items-center gap-2'>
                  {token ? (
                      <>
                        <li> <Link className='text-white' to={'/profile'}>{user.username}</Link> </li>
                      <li> <button onClick={handleLogout} className='text-white' to={'/login'}>Logout</button> </li>
                      </>

                  ) : (
                    <>
                      <li> <Link className='text-white' to={'/login'}>login</Link> </li>
                      <li> <Link className='text-white' to={'/register'}>Register</Link> </li>
                    </>
                  )}
                    
                </ul>
            </div>
       </div>
    </div>
  )
}

export default Header