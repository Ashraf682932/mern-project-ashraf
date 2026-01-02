import React from 'react'
import { Layout } from '../layout/Layout'
import Products from '../components/Products'

const ProductDetails = () => {
  return (
    <Layout>
        <div className='w-[80%] mx-auto'>
            <div className='my-7 grid grid-cols-2'>
                <div>
                    <img src="/images/pro1.jpg" alt="" />
                </div>
                <div>
                    <h1 className='text-4xl font-bold text-orange-600'>Snekaer A450</h1>
                    <h2 className='text-2xl font-bold'>$ 650</h2>
                    <h3 className='text-2xl'>Category: <span>Shirt</span></h3>
                    <h3 className='text-2xl'>Brand: <span>Menz World</span></h3>
                    <h3 className='text-2xl'>Stock: <span>2</span></h3>
                    <h3 className='font-bold'>Description:</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. A, incidunt saepe! Quam dignissimos magni obcaecati assumenda ea quod quia atque consequatur, animi autem perspiciatis rerum incidunt eveniet amet sint corporis.</p>
                    
                   <div>
                     <div className='my-3'>
                        <button className='w-[40px] h-[40px] p-2 border border-gray-300 rounded'>-</button>
                        <input type="text" className='border text-center rounded h-[40px] border-gray-300 outline-0' value={0} />
                        <button className='w-[40px] h-[40px] p-2 border border-gray-300 rounded'>+</button>
                     </div>
                     <button className='bg-orange-600 my-3 text-white px-4 py-2'>Add to Cart</button>
                   </div>
                </div>
            </div>

            <Products title={'Related Products'} link={'/'} />
        </div>
    </Layout>
  )
}

export default ProductDetails