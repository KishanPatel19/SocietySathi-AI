import Resident from "../models/residentModel.js";
import {
  sendErrorResponse,
  sendSuccessResponse,
} from "../utils/apiResponse.js";

const MAX_FLOOR = 9;

// Create getResidents controller here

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
        return sendErrorResponse(res, 500 , error.message)
    }
}
