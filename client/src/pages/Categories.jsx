import React, { useEffect, useState } from 'react'
import { Layout } from '../layout/Layout'
import { toast } from 'react-toastify';

const Categories = () => {

    const [data, setData] = useState([])

    const getAllCategories = async () => {
        const res = await fetch("http://localhost:5000/api/v1/category/all-category");
        const data = await res.json()
        if(data.status ==true)
        {
         setData(data.data)
        }else{
            toast.error(data.messages)
        }
    }


    useEffect(() => {
        getAllCategories()
    },[])
  return (
    <Layout>
        <div  className='w-[80%] mx-auto my-5'>
            <h1>Categories</h1>

            <div className='flex gap-3 my-5'>

                {data?.map(singleCat => (
                     <div key={`cat-${singleCat._id}`} className='border border-gray-300 rounded p-4 flex flex-col items-center'>
                        <img className='w-24' src={`http://localhost:5000/uploads/images/${singleCat.image}`} alt="" />
                        <h3 className='text-xl font-bold'>Shirt</h3>
                    </div>
                ))}
               

            </div>
        </div>
    </Layout>
  )
}

export default Categories