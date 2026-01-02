import mongoose from "mongoose";

const ProductSchema =   mongoose.Schema({
    product_name: String,
    price: String,
    category: String,
    description: String,
    brand: String,
    stock: String,
    image: String
})


const Product = mongoose.model("products", ProductSchema)

export default Product