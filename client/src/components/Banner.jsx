import React from 'react'

const Banner = () => {
  return (
    <div className='w-full h-[500px]  flex items-center justify-between gap-8'>
            <img src="/images/banner.png" alt="" className='w-[40%]' />
        <div className='flex-1'>
            <h1 className='text-5xl'>Let's Shop <br /> from Storemart</h1>
        </div>
    </div>
  )
}

export default Banner