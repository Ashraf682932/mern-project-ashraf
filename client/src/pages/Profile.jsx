import React from 'react'
import { Layout } from '../layout/Layout'

const Profile = () => {
  return (
    <Layout>
        <div className='w-[80%] mx-auto grid grid-cols-3'>
            <div className='my-4'>
                <div className='bg-gray-300 p-4 flex justify-center flex-col gap-2 items-center'>
                    <img src="/images/profile.png" className='w-32 bg-white rounded-full' alt="" />
                    <h1 className='text-2xl font-bold'>Test User</h1>
                </div>
            </div> 
            <div className='col-span-2 p-4'>
            <div className='flex flex-col gap-2'>
                <label htmlFor="">Full Name</label>
                <input type="text" value={'Customer Name'} className='h-[35px] border border-gray-400 rounded outline-0 px-3 text-sm' />
            </div>

             <div className='flex flex-col gap-2'>
                <label htmlFor="">Email Address</label>
                <input type="text" value={'customer@gmail.com'} className='h-[35px] border border-gray-400 rounded outline-0 px-3 text-sm' />
            </div>

             <div className='flex flex-col gap-2'>
                <label htmlFor="">Address</label>
                <input type="text" value={'Dhaka Bangladesh'} className='h-[35px] border border-gray-400 rounded outline-0 px-3 text-sm' />
            </div>

            <button className='bg-orange-600 text-white py-2 px-4 mt-4'>Update</button>
            </div> 
        </div>
    </Layout>
  )
}

export default Profile