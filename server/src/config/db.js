import mongoose from "mongoose"
import env from "./env.js"


const connectDB = async()=>{

    try {
        await mongoose.connect(env.MONGODB_URI)
        console.log("Databae Connected Successfully !")
        console.log("Connected DB:", mongoose.connection.name);
    } catch (error) {
        console.log(error)
        throw error
    }

}

export default connectDB;