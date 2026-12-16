import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { sendErrorResponse , sendSuccessResponse } from "./utils/apiResponse.js" 
import residentRoutes from "./routes/residentRoutes.js"
import welcomeRoutes from "./routes/welcomeRoutes.js"


dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/residents" , residentRoutes)
app.use("/api/welcome", welcomeRoutes)




export default app


