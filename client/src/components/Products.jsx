import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { addToCart } from '../service/redux/slices/cartHistoryslice'

const Products = ({title,link}) => {


    const dispatch = useDispatch()

    const [products, setProducts] = useState([
        {
            id: 1,
            title: "Product name 1",
            price: 328,
            image: "/images/pro1.jpg"
        },
         {
            id: 2,
            title: "Product name 2",
            price: 328,
            image: "/images/pro1.jpg"
        }
        ,
         {
            id: 3,
            title: "Product name 3",
            price: 328,
            image: "/images/pro1.jpg"
        },
        ,
         {
            id: 4,
            title: "Product name 4",
            price: 328,
            image: "/images/pro1.jpg"
        },
        ,
         {
            id: 5,
            title: "Product name 5",
            price: 328,
            image: "/images/pro1.jpg"
        }
    ])

    const handleCart = (item) => {
        // dispatch

        const obj = {
            ...item,
            quantity: 1
        }

        dispatch(addToCart(obj))
        toast.success("Product Added to Cart")
    }

  return (
    <div className='mb-[50px]'>
        <div className='w-full h-[50px] flex justify-between'>
            <h1 className='text-2xl'>{title}</h1>
            <Link to={link}>View All</Link>
        </div>

        <div className='flex gap-3'>
          
          {products.map(singleProduct => (
             <div key={`product-${singleProduct.id}`} className='border border-gray-300 rounded-2xl p-3'>
                <img src="/images/pro1.jpg" alt="" />
                <div>
                    <Link to={'/product-details'} className='text-2xl font-bold'>Sneaker A45</Link>
                    <h2 className='text-2xl'><span className='text-orange-600'>$</span> 652</h2>
                    <button onClick={() => handleCart(singleProduct)} className='bg-orange-600 text-white px-4 py-2'>Add to Cart</button>
                </div>
            </div>

          ))}
           
             
        </div>
    </div>
  )
}

export default Products