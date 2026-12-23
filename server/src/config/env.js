


const PORT = Number(process.env.PORT || 5000)

if(!(Number.isInteger(PORT)) || PORT < 1 || PORT > 65535){
    throw new Error("Invalid PORT Number ")
}

if(!process.env.MONGODB_URI){
    throw new Error("MONGODB_URI is missing")
}

const env = {
    PORT :PORT ,
    MONGODB_URI : process.env.MONGODB_URI

}

export default env