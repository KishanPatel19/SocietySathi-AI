import "dotenv/config";
import app from "./app.js";

import env from "./config/env.js";
import connectDB from "./config/db.js";

const PORT = env.PORT;

const startServer = async()=>{

    try {
        await connectDB();

        app.listen(PORT , ()=>{
            console.log(`Server is running on port ${PORT}`)
        })
    } catch (error) {
        console.error("Failed To Start Server ",error.message)
        process.exit(1)
    }
}

startServer()