import mongoose, { Types } from "mongoose";

const todoSchema = mongoose.Schema({
    task : {
        type : String,
        required : true
    },
    completed : {
        type : Boolean,
        default : false
    }
}, { timestamps: true })

export const todoUser = mongoose.model("todoUser",todoSchema)