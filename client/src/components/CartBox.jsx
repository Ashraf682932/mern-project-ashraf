import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeCart } from '../service/redux/slices/cartSlice'
import { useNavigate } from 'react-router-dom'

const CartBox = () => {
  const cartStatus = useSelector(state => state.cart.status)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const data = useSelector(state => state.cartHistory.data)
  const navigateToCart = () => {
    dispatch(closeCart())
    navigate('/cart')
  }
  return (
    <div onClick={() => dispatch(closeCart())} className={`w-full h-screen bg-black/50 fixed left-0 top-0 ${cartStatus ? 'translate-x-0' : 'translate-x-full'} `}>
        <div onClick={(e) => e.stopPropagation()}  className={`fixed w-[300px] bg-white h-screen right-0 top-0 transition-transform ${cartStatus ? 'translate-x-0' : 'translate-x-full'}`}>

          <div className='w-full h-full p-4 relative'>
              <h1 className='text-2xl font-bold'>Cart History</h1>


            {data?.map(item => (
              <div key={`cart-${item.id}`} className='flex gap-3'>
                <div>
                  <img src="/images/pro1.jpg" className='w-24' alt="" />
                </div>
               <div>
                 <div>
                  <span>$ {item.price}</span>
                   <span>X {item.quantity}</span>
                 </div>

                 <div>
                  <span className='text-sm'>{item.title} </span>
                 </div>
               </div>
              </div>
            ))}
             

              <div className='absolute bottom-8 left-0 flex justify-around w-full'>
                <button onClick={navigateToCart} className='bg-orange-600 text-white py-2 px-3'>View Cart</button>
                <button className='bg-orange-600 text-white py-2 px-3'>Checkout</button>
              </div>
          </div>
        </div>
    </div>
  )
}

export default CartBox