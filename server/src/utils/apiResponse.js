
export function sendSuccessResponse(res , statusCode , message , data){
    return res.status(statusCode).json({
        data : data,
        success: true,
        message : message
    })
}

export function sendErrorResponse(res , statusCode , message){
    return res.status(statusCode).json({
        data: null,
        success:false,
        message : message
    })
}