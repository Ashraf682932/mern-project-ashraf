import mongoose from "mongoose";

const UserSchema = mongoose.Schema({
    username: {
        type: String, 
    },
    email: {
        type: String
    },
    password: {
        type: String
    },
    address: {
        type: String
    },
    role: {
        type: String
    }
})

const User = mongoose.model("users", UserSchema)

export default User