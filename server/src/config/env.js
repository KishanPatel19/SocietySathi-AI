


const PORT = Number(process.env.PORT || 5000)

if(!(Number.isInteger(PORT)) || PORT < 1 || PORT > 65535){
    throw new Error("Invalid PORT Number ")
}

const env = {
    PORT :PORT ,

}

export default env