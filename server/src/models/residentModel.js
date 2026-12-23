import mongoose from "mongoose";

const residentSchema = new mongoose.Schema({

    name:{
        type:String,
        required:true,
        trim:true
    },
    flatNumber:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        uppercase: true
    },
    floor:{
        type:Number,
        required:true,
        min:1,
        max:9

    },
    phone:{
        type:String,
        required:true
    },
    email:{
        type:String,
        trim:true,
        lowercase:true
    }


},{
    timestamps : true
})


const Resident = mongoose.model("Resident",residentSchema)

export default Resident