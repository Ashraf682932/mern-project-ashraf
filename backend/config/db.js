import mongoose  from "mongoose";


const db_connect = async () => {
    try {
       await mongoose.connect(process.env.DB_URI)
    } catch (error) {
        console.log(error)
    }
}


export default db_connect