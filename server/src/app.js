import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { sendErrorResponse , sendSuccessResponse } from "./utils/apiResponse.js" 

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

const MAX_FLOOR = 9
const residents = [
    { flat: "C-101", name: "Rahul", floor: 1 },
    { flat: "C-102", name: "Amit", floor: 1 },
    { flat: "C-201", name: "Priya", floor: 2 },
    { flat: "C-202", name: "Neha", floor: 2 },
    { flat: "C-301", name: "Karan", floor: 3 },
    { flat: "C-302", name: "Riya", floor: 3 },
    { flat: "C-501", name: "Jay", floor: 5 }
];


app.get("/api/welcome" , (req,res)=>{

    const name = req.query.name 
    console.log(name)

    if( !name ){

       return sendErrorResponse(res , 400 , "Please provide valid name")

     
    }else{

       return sendSuccessResponse(res , 200 , `Welcome to SocietySathi dear ${name}` , null)
 
    }
 
})

app.get("/api/residents" ,(req,res)=>{

    if(req.query.floor === undefined){

      return  sendSuccessResponse(res , 200 , "Residents  Data Fetched Successfully !", residents)
    } 
    else{

         const floor = Number(req.query.floor)

    if(Number.isNaN(floor) || !( Number.isInteger(floor)) || floor <= 0 || floor > MAX_FLOOR ){
     
      return  sendErrorResponse( res , 400 , "Please enter valid floor number " )
   
    }

   const filteredResident =  residents.filter((resident)=>{
        return resident.floor === floor
    })

    return sendSuccessResponse(res , 200 , "Resident Data Fetched Successfully !" , filteredResident) 
    
    }

     
})

export default app


