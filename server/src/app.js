import express from "express"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())


app.get("/api/welcome" , (req,res)=>{

    const name = req.query.name 
    console.log(name)

    if( !name ){
           res.status(400).json({
        message : `Please provide valid name`,
        success : false
        
    })
    }else{
    res.status(200).json(
        {
            message : `Welcome to SocietySathi dear ${name} `,
            success : true
        }
    )
    }
 
})

export default app