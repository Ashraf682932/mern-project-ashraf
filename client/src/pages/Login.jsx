import React, { useEffect, useState } from 'react'
import { Layout } from '../layout/Layout'
import Logo from '../components/Logo'
import { useDispatch, useSelector } from 'react-redux'
import { loginProcess } from '../service/redux/authSlice'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Login = () => {

    const [user,setUser] = useState({
        email: "",
        password: ""
    })


    const token = useSelector(state => state.auth.token)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const submitLogin = async (e) => {
        // const ue = "customer@gmail.com"
        // const up = "12345678"
        e.preventDefault()
      const res =   await fetch("http://localhost:5000/api/v1/auth/login",{
            method: "POST",
            headers: {
                'Content-Type' : "application/json"
            },
            body: JSON.stringify({email :user.email , password : user.password})
        })

    const onnData = await res.json()

      if(onnData.status == true)
      {
        dispatch(loginProcess({user: onnData.data.user, token : onnData.data.token}))
        navigate("/profile")

      }else{
        toast.error(onnData.message)
      }

        // if(user.email == ue && user.password == up)
        // {
        //     const token = "DSFGHFDSFDG";


        //     const userObj = {
        //         email: "customer@gmail.com",
        //         name: "Customer",
        //         address: "Dhaka",
        //         image: ""
        //     }
           
        //     dispatch(loginProcess({user, token}))
        //     navigate("/profile")
        // }else{
        //     alert("dgfgf")
        // }
    }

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
                    <label>Email Address</label>
                    <input onChange={(e) => setUser({...user, email: e.target.value})} type="email" placeholder='Email address' className='border px-3 text-sm border-gray-300 h-[30px] rounded outline-0 bg-white' />
                </div>

                 <div className='flex flex-col gap-2'>
                    <label>Password</label>
                    <input onChange={(e) => setUser({...user, password: e.target.value})} type="password" placeholder='Enter Your Password' className='border px-3 text-sm border-gray-300 h-[30px] rounded outline-0 bg-white' />
                </div>

                <button onClick={submitLogin} className='bg-orange-600 text-white my-4 px-4 py-2 rounded'>Login</button>
            </div>
        </div>
    </Layout>
  )
}

export default Login