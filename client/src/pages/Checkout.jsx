import React from 'react'
import { Layout } from '../layout/Layout'

const Checkout = () => {


    const history ={
        customer_name : "Muhit Joy",
        address: "test address",
        city:"dhaka",
        state: "state",
        zipcode: 5058,
        total_price: 8000,
        currency: "BDT"
    }

    const submitPayment = async () => {
       const res =  await fetch('http://localhost:5000/order-process', {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({...history})
        });


        const data = await res.json()

       if(data.url)
       {
          window.location.href = data.url
       }
    }

  return (
    <Layout>
        <div className='w-[80%] mx-auto my-5'>
            <h1 className='text-3xl font-bold'>Checkout</h1> 

            <div className='w-full grid grid-cols-3 my-8'>
                <div className='col-span-2'>
                    <h1 className='text-xl font-bold'>Billing History</h1>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="">Full Name</label>
                        <input type="text" className='border border-gray-400 rounded h-[35px] outline-0 px-3' placeholder='Full name' />
                    </div>

                     <div className='flex flex-col gap-2'>
                        <label htmlFor="">Email</label>
                        <input type="email" className='border border-gray-400 rounded h-[35px] outline-0 px-3' placeholder='Email Address' />
                    </div>

                      <div className='flex flex-col gap-2'>
                        <label htmlFor="">Country</label>
                        <select className='border border-gray-400 rounded h-[35px] outline-0 px-3'>
                            <option>Select Country</option>
                            <option>Bangladesh</option>
                            <option>Pakistan</option>
                            <option>USA</option>
                        </select>
                    </div>

                    <div className='grid grid-cols-3 gap-2'>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="">City</label>
                        <input type="email" className='border border-gray-400 rounded h-[35px] outline-0 px-3' placeholder='City' />
                    </div>

                      <div className='flex flex-col gap-2'>
                        <label htmlFor="">State</label>
                        <input type="email" className='border border-gray-400 rounded h-[35px] outline-0 px-3' placeholder='State' />
                    </div>

                      <div className='flex flex-col gap-2'>
                        <label htmlFor="">Zipcode</label>
                        <input type="email" className='border border-gray-400 rounded h-[35px] outline-0 px-3' placeholder='Zipcode' />
                    </div>
                    </div>
                </div>
                <div>
                    <h1 className='text-xl font-bold'>Product History</h1>
                    <div className='p-4'>


                        <div className='flex gap-1 my-2'>
                            <div className='bg-white p-2 border border-gray-200 rounded w-fit'>
                                <img src="/images/pro1.jpg" className='w-[80px]' alt="" />
                            </div>

                            <div>
                               <div className='flex gap-3'>
                                 <span className='text-sm font-bold'>Sneaker 450</span>
                                 <span className='text-sm font-bold'>1x</span>
                               </div>
                               <span>$8750</span>
                            </div>
                        </div>

                         <div className='flex gap-1 my-2'>
                            <div className='bg-white p-2 border border-gray-200 rounded w-fit'>
                                <img src="/images/pro1.jpg" className='w-[80px]' alt="" />
                            </div>

                            <div>
                               <div className='flex gap-3'>
                                 <span className='text-sm font-bold'>Sneaker 450</span>
                                 <span className='text-sm font-bold'>1x</span>
                               </div>
                               <span>$8750</span>
                            </div>
                        </div>

                         <div className='flex gap-1 my-2'>
                            <div className='bg-white p-2 border border-gray-200 rounded w-fit'>
                                <img src="/images/pro1.jpg" className='w-[80px]' alt="" />
                            </div>

                            <div>
                               <div className='flex gap-3'>
                                 <span className='text-sm font-bold'>Sneaker 450</span>
                                 <span className='text-sm font-bold'>1x</span>
                               </div>
                               <span>$8750</span>
                            </div>
                        </div>


                        <div className='flex justify-between'>
                            <span>Total</span>
                            <span>$545</span>
                        </div>

                         <div className='flex justify-between'>
                            <span>Discount</span>
                            <span>$5</span>
                        </div>

                         <div className='flex justify-between'>
                            <span>Subtotal</span>
                            <span>$554</span>
                        </div>

                        <button onClick={submitPayment} className='bg-orange-600 text-white text-sm py-2 px-4'>Pay Now</button>
                        
                    </div>
                </div>
            </div>
        </div>
    </Layout>
  )
}

export default Checkout