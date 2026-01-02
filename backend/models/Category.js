import mongoose from "mongoose";

const CategorySchema = mongoose.Schema({
    name: {
        type: String,
        required: [true, "Category Name is Required"],
        unique: [true, "Category Name Already Exist"]
    },
    status: {
        type: Boolean
    },
    image: {
        type: String
    }
})


const Category = mongoose.model("categories", CategorySchema)

export default Category;