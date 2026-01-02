import React from 'react'
import { Layout } from '../layout/Layout'
import Banner from '../components/Banner'
import Categories from '../components/Categories'
import Products from '../components/Products'

const Home = () => {
  return (
    <Layout>
        <div className='w-[80%] mx-auto'>
            {/* banner  */}
            <Banner /> 
            {/* categories  */}
            <Categories />
            {/* products  */}
            <Products title="New Arrival" link="/" />

             {/* products  */}
            <Products title="Feature Products" link="/" />

            {/* products  */}
            <Products title="Top Rated Products" link="/" />
        </div> 
    </Layout>
  )
}

export default Home