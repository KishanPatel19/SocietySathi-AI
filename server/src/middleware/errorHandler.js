import { sendErrorResponse } from "../utils/apiResponse.js";

const errorHandler =(err , req , res , next)=>{

    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error "

    return sendErrorResponse(res , statusCode , message )

}

export default errorHandler