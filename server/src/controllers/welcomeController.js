import { sendErrorResponse , sendSuccessResponse } from "../utils/apiResponse.js";

export const welcome =(req,res)=>{

        
    const name =  req.query.name;

    if(!name){
        return sendErrorResponse(res, 400 , "Please Enter Your Name !" );
    }

    return sendSuccessResponse(res , 200 , `Welcome to SocietySathi AI dear ${name}`);
}