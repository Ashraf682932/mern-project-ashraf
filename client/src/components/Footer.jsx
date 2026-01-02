import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import { BiLogoFacebookCircle } from "react-icons/bi";
import { AiFillTwitterCircle } from "react-icons/ai";
import { RiInstagramFill } from "react-icons/ri";
import { AiFillYoutube } from "react-icons/ai";
import { AiFillGoogleCircle } from "react-icons/ai";


const Footer = () => {
  return (
    <div className='w-full bg-gray-700'>
        <div className='w-[80%] mx-auto py-6'>
            {/* footer top */}
           <div className='grid grid-cols-4 mb-3 py-2 gap-4'>
            {/* footer logo  */}
            <div className='col-span-2'>
                 <Logo />
                 <p className='text-white'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus sit qui soluta consectetur necessitatibus numquam, quas possimus beatae ullam quisquam placeat enim sequi, quos ratione! Molestias nobis suscipit nesciunt ullam?</p>
            </div>

            <div>
                <div className='h-[50px]'>
                    <h1 className='text-2xl text-white'>Quick Links</h1>
                </div>
                <ul className='flex flex-col gap-2'>
                    <li>
                        <Link className='text-white' to={'/'}>Products</Link>
                    </li>
                    <li> <Link className='text-white' to={'/'}>Contact</Link></li>
                    <li><Link className='text-white' to={'/'}>About</Link></li>
                    <li> <Link className='text-white' to={'/'}>Help & FAQ</Link></li>
                </ul>
            </div>
            <div>
                <div className='h-[50px]'>
                    <h1 className='text-2xl text-white'>Social Links</h1>
                </div>

                <ul className='flex gap-3'>
                    <li> <Link className='text-white text-2xl' to={'/'}> <BiLogoFacebookCircle /> </Link> </li>
                    <li> <Link className='text-white text-2xl' to={'/'}> <AiFillTwitterCircle /> </Link> </li>
                    <li> <Link className='text-white text-2xl' to={'/'}> <RiInstagramFill /> </Link> </li>
                    <li> <Link className='text-white text-2xl' to={'/'}> <AiFillYoutube /> </Link> </li>
                    <li> <Link className='text-white text-2xl' to={'/'}> <AiFillGoogleCircle /> </Link> </li>
                </ul>
            </div>
           </div>

           {/* footer bottom */}
           <div className='w-full h-[50px] items-center flex justify-between border-t border-gray-600'>
                <ul className='flex gap-3'>
                    <li><Link className='text-white' to={'/'}>Terms & Conditions</Link></li>
                    <li><Link className='text-white' to={'/'}>Privacy Policy</Link></li>
                </ul>

                <h3 className='text-sm text-white'>Developed by Ashraf </h3>
           </div>
        </div>
    </div>
  )
}

export default Footer