import React from 'react'

const Categories = () => {
  return (
    <div className='mb-[30px]'>
        <div className='w-full h-[50px]'>
            <h1 className='text-2xl'>Categories</h1>
        </div>

        <div className='flex gap-4 my-3 justify-between'>
            {/* single category  */}
            <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>

             <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>

             <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>

             <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>

             <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>

             <div className='border border-gray-300 rounded-2xl p-2'>
                <img src="/images/shirt.jpg" alt="" className='w-[150px]' />
                <h1 className='text-2xl font-bold text-center'>Shirt</h1>
            </div>
             
        </div>
    </div>
  )
}

export default Categories