import Resident from "../models/residentModel.js";
import {
  sendErrorResponse,
  sendSuccessResponse,
} from "../utils/apiResponse.js";

const MAX_FLOOR = 9;

// get resident by floor 

export const getResidents = async (req, res) => {
  try {
    let residents;

    if (req.query.floor === undefined) {

      residents = await Resident.find();

    } else {
      const floor = Number(req.query.floor);
      if (
        Number.isNaN(floor) ||
        !Number.isInteger(floor) ||
        floor <= 0 ||
        floor > MAX_FLOOR
      ) {
        return sendErrorResponse(
          res,
          400,
          "Please Provide Valid Floor Number ",
        );
      }

      residents = await Resident.find({floor : floor})

    }

    return sendSuccessResponse(res ,200 , "Residents data featched successfully !" , residents)
  } catch (error) {

    return sendErrorResponse(res, 500 , error.message)
  }
};

//get resident by id 

export const getResidentById = async(req,res) =>{
    try {
        const residentId = req.params.id
        const residentInfo = await Resident.findById(residentId)

        if(!residentInfo){
            return sendErrorResponse(res , 404 , "Resident Not Found")
        }

        return sendSuccessResponse(res , 200 , "Resident found successfully " , residentInfo)
    } catch (error) {
        
        if(error.name === "CastError"){
            return sendErrorResponse(res , 400 , "Invalid mongoDB Id ")
        }
        return sendErrorResponse(res , 500 , error.message)
    

    }
}



//Create Resident

export const createResident= async(req,res)=>{
    try {
        
        const residentInfo = req.body;

        const createdResident = await Resident.create(residentInfo)

        return sendSuccessResponse(res, 201 , "Resident created successfully !" , createdResident)

    } catch (error) {
        if(error.name === "ValidationError"){
            return sendErrorResponse(res , 400 , error.message)
        }
        if(error.code === 11000){ 
            return sendErrorResponse(res , 409 , "This flat number is already registered")
        }
        return sendErrorResponse(res, 500 , error.message)
    }
}

// Update resident 

export const updateResident = async(req , res)=>{
    try {
        const residentId = req.params.id
        const newInfo = req.body

        const updatedResident = await Resident.findByIdAndUpdate(
            residentId,
            newInfo,
            {
                new:true,
                runValidators:true
            }
        )

        if(!updatedResident){
           return sendErrorResponse(res , 404 , "Resident Not Found")
        }

      return   sendSuccessResponse(res , 200 , "Resident information updated successfully " , updatedResident)

    } catch (error) {

        if(error.name === "ValidationError"){
            return sendErrorResponse(res , 400 , error.message)
        }
        if(error.name === "CastError"){
            return sendErrorResponse(res , 400 , "Invalid mongoDB Id ")
        }
        
        return sendErrorResponse(res , 500 , error.message)

    }
}

//Delete Resident 
export const deleteResident = async(req ,res)=>{
    try {
        const residentId = req.params.id;
        const deletedResident = await Resident.findByIdAndDelete(residentId)
        if(!deletedResident){
          return  sendErrorResponse(res , 404 , "Resident Not Found !")
        }
        return sendSuccessResponse(res , 200 , "Resident deleted successfully !" , deletedResident)
    } catch (error) {
      
        if(error.name === "CastError"){
            return sendErrorResponse(res , 400 , "Invalid mongoDB Id ")
        }
        return sendErrorResponse(res , 500 , error.message)
    }
}