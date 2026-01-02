import React, { useEffect } from 'react'
import { Layout } from '../layout/Layout'
import Logo from '../components/Logo'
import { useSelector } from 'react-redux'

const Register = () => {

  const token = useSelector(state => state.auth.token)

    useEffect(() => {
          if(token)
          {
              navigate('/profile')
          }
      }, [token])

  return (
    <Layout>
         <div className='w-full h-[80vh] flex items-center justify-center'>
            <div className='shadow-2xl border bg-gray-500 border-gray-300 rounded-2xl p-4 w-[400px]'>
                <Logo /> 

                <div className='flex flex-col gap-2 mt-4'>
                    <label>Username</label>
                    <input type="text" placeholder='Username' className='border px-3 text-sm border-gray-300 h-[30px] rounded outline-0 bg-white' />
                </div>

                 <div className='flex flex-col gap-2 mt-4'>
                    <label>Email Address</label>
                    <input type="email" placeholder='Email address' className='border px-3 text-sm border-gray-300 h-[30px] rounded outline-0 bg-white' />
                </div>

                 <div className='flex flex-col gap-2'>
                    <label>Password</label>
                    <input type="password" placeholder='Enter Your Password' className='border px-3 text-sm border-gray-300 h-[30px] rounded outline-0 bg-white' />
                </div>

                <button className='bg-orange-600 text-white my-4 px-4 py-2 rounded'>Register</button>
            </div>
        </div>
    </Layout>
  )
}

export default Register