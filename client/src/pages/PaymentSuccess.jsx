import React from 'react'
import { Layout } from '../layout/Layout'
import { useParams } from 'react-router-dom'

const PaymentSuccess = () => {
    const {tranId} = useParams()
  return (
    <Layout>
        <div className='w-[80%] mx-auto my-4'>
            <h1 className='text-3xl text-green-600 font-bold'>Payment Succesfull</h1>
            <span className='text-xl font-bold'>Transaction ID :</span> <span className='text-lg'>{tranId}</span>
        </div>
    </Layout>
  )
}

export default PaymentSuccess