import dotenv from "dotenv"
dotenv.config()
import express from "express"
import cors from "cors"
import dbConnect from "./db/db.js"
import router from "./routes/todoRoutes.js"
const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT || 4000

await dbConnect();

app.use("/api",router)
app.get("/",(req,res)=>{
     res.send("Api is working ")
})

app.listen(port,()=>{
    console.log(`running on port ${port}`)
})