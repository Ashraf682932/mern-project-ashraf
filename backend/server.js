import express from 'express'
import dotenv from 'dotenv'
dotenv.config()
import db_connect from './config/db.js'
const app = express();
import path from 'path'
import url from 'url'
import mongoose from 'mongoose';
import cors from 'cors'

import SSLCommerzPayment from 'sslcommerz-lts'

app.use(cors())
const store_id = process.env.STORE_ID
const store_passwd = process.env.STORE_PASS
const is_live = false;
app.use(express.json())


// SSL COMMERZ API 
//sslcommerz init
app.post('/order-process', (req, res) => {

    const {customer_name,
            address,
            city,
            state,
            zipcode,
            total_price,
            currency} = req.body


    const tranId = `TRX545554545454`

    const data = {
        total_amount: total_price,
        currency: currency,
        tran_id: tranId, // use unique tran_id for each api call
        success_url: `http://localhost:5000/success/${tranId}`,
        fail_url: 'http://localhost:3030/fail',
        cancel_url: 'http://localhost:3030/cancel',
        ipn_url: 'http://localhost:3030/ipn',
        shipping_method: 'Courier',
        product_name: 'Computer.',
        product_category: 'Electronic',
        product_profile: 'general',
        cus_name: customer_name,
        cus_email: 'customer@example.com',
        cus_add1: address,
        cus_add2: 'Dhaka',
        cus_city: city,
        cus_state: state,
        cus_postcode: zipcode,
        cus_country: 'Bangladesh',
        cus_phone: '01711111111',
        cus_fax: '01711111111',
        ship_name: customer_name,
        ship_add1: 'Dhaka',
        ship_add2: 'Dhaka',
        ship_city: 'Dhaka',
        ship_state: 'Dhaka',
        ship_postcode: 1000,
        ship_country: 'Bangladesh',
    };



    // mongodb data insert into OrderHistory with transaction id {tranId}
    // products details payment method, status : false

    const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live)
    console.log(sslcz)
    sslcz.init(data).then(apiResponse => {
        // Redirect the user to payment gateway
        let GatewayPageURL = apiResponse.GatewayPageURL
        res.json({url: GatewayPageURL})
        console.log('Redirecting to: ', GatewayPageURL)
    });
})

app.post('/success/:tranId', (req, res) => {
    const tranId = req.params.tranId
   
    // mongodb with tranId status true


    res.redirect(`http://localhost:5173/payment-success/${tranId}`)
})

const current_filename = url.fileURLToPath(import.meta.url)
const __dirname = path.dirname(current_filename)

app.use("/uploads", express.static(path.join(__dirname, "uploads")))


db_connect().then(() => {
    console.log("DATABASE CONNECTED")
}).catch(err => console.log(err))

app.listen(process.env.PORT, () => {
    console.log("SERVER IS RUNNING.")
});

export default app