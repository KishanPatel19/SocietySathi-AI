
import { sendErrorResponse, sendSuccessResponse } from "../utils/apiResponse.js"

const MAX_FLOOR = 9

const residents = [
    { flat: "C-101", name: "Rahul", floor: 1 },
    { flat: "C-102", name: "Amit", floor: 1 },
    { flat: "C-201", name: "Priya", floor: 2 },
    { flat: "C-202", name: "Neha", floor: 2 },
    { flat: "C-301", name: "Karan", floor: 3 },
    { flat: "C-302", name: "Riya", floor: 3 },
    { flat: "C-501", name: "Jay", floor: 5 }
]

// Create getResidents controller here

export const getResidents =(req,res)=>{
    if(req.query.floor === undefined){
        return sendSuccessResponse(res , 200 , "Residents Data Fetched Successfully !" , residents)
    }

    const floor = Number(req.query.floor);

    if(Number.isNaN(floor) || !(Number.isInteger(floor)) || floor <= 0 || floor > MAX_FLOOR){
        return sendErrorResponse(res , 400 , "Please Provide Valid Floor Number ")
    }

    const filteredResident = residents.filter((resident)=>resident.floor === floor)

    return sendSuccessResponse(res, 200 , "Resident Data Fetched SuccessFully !" , filteredResident)


}