import express from "express"
import cors from "cors"


import residentRoutes from "./routes/residentRoutes.js"
import welcomeRoutes from "./routes/welcomeRoutes.js"
import errorHandler from "./middleware/errorHandler.js"
import notFound from "./middleware/notFound.js"




const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/residents" , residentRoutes)
app.use("/api/welcome", welcomeRoutes)

app.use(notFound)
app.use(errorHandler)

export default app


