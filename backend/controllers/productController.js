import Product from '../models/Product.js'

export const addProduct  = async (req, res) => {
    try {
        const {product_name, price, category, brand, stock, descriotion} = req.body
        await Product.create({product_name, price, category, brand, stock, descriotion})

        res.json({
            status : true,
            messge: "Product added successfully"
        })
    } catch (error) {
         res.json({
            status : false,
            messge: error.messge
        })
    }
}