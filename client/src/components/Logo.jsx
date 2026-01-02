import React from 'react'
import { Link } from 'react-router-dom'
import { GiBeachBag } from "react-icons/gi";

const Logo = () => {
  return (
    <Link to={'/'} className='text-3xl text-white font-bold flex items-center gap-1 select-none'><GiBeachBag className='text-orange-600 rotate-12' /> Storemart <span className='text-orange-600'>.</span></Link>
  )
}

export default Logo