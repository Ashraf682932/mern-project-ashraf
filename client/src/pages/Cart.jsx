import React from 'react'
import { Layout } from '../layout/Layout'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart } from '../service/redux/slices/cartHistoryslice'

const Cart = () => {
    const data = useSelector(state => state.cartHistory.data)
    const dispatch = useDispatch()
    console.log(data, 'cart')

    const removeCart = (id) => {
        dispatch(removeFromCart({id: id}))
    }
  return (
   <Layout>
    <div className='w-[80%] mx-auto my-5'>
       <h1 className='text-3xl font-bold'>Cart History</h1>

       <table className='w-full my-5'>
        <thead>
            <tr className='border h-[35px]'>
                <th className='bg-gray-500'>Sl.</th>
                <th className='bg-gray-500'>Product</th>
                <th className='bg-gray-500'>Quanity</th>
                <th className='bg-gray-500'>Price</th>
                <th className='bg-gray-500'>Total</th>
                <th className='bg-gray-500'>Action</th>
            </tr>
        </thead>


        <tbody>


            {data?.map(item => (
                 <tr key={`cartHistory-${item.id}`}>
                    <td className='border text-center'>1.</td>
                    <td className='border text-center'>
                        <div className='flex gap-2 items-center'>
                            <img src="/images/pro1.jpg" className='w-32' alt="" />
                            <Link to={'/product-details'} className='font-bold text-orange-600'>{item.title}</Link>
                        </div>
                    </td>
                    <td className='border text-center'>{item.quantity}</td>
                    <td className='border text-center'>{item.price}</td>
                    <td className='border text-center'>{item.quantity * item.price}</td>
                    <td className='border text-center'>
                        <button onClick={() => removeCart(item.id)} className='bg-orange-600 text-white text-sm px-4 py-2'>Remove</button>
                    </td>
                </tr>
            ))}

        


        </tbody>

        <tfoot>
            <tr>
                <td colSpan={4} className='border text-end pr-2'>Total</td>
                <td className="border pl-8" colSpan={2}>{ data.reduce((acc , item) => { return acc + item.quantity * item.price}, 0) }</td>
            </tr>
        </tfoot>
       </table>

       <div className='flex justify-end'>
        <Link to={'/checkout'} className='bg-orange-600 text-white text-sm py-2 px-4'>Procceed Checkout</Link>
       </div>
    </div>
   </Layout>
  )
}

export default Cart