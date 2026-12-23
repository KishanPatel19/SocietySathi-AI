import mongoose from "mongoose"
import env from "./env.js"


const connectDB = async()=>{

    try {
        await mongoose.connect(env.MONGODB_URI)
        console.log("Databae Connected Successfully !")
    } catch (error) {
        console.log(error)
        throw error
    }

}

export default connectDB;