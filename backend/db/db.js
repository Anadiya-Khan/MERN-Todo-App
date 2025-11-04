import mongoose from "mongoose";

const dbConnect = async(req,res)=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongoDB got connected")
    }catch(error){
        console.log("MongoDB connection error",error)
        res.status(404).send({success : false,message:"Connection failed" })
    }
}
export default dbConnect