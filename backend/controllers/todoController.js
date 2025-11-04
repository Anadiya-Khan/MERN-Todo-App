import { todoUser } from "../models/todoModel.js"

export const getAllTodo = async(req,res) =>{
       try {
        const todos = await todoUser.find()
        res.json({success : true , data : todos})
       } catch (error) {
        console.log(error)
        res.json({success : false , message : "Cannot get all todos"})
       }
}

export const getTodoById = async (req,res) =>{
    try {
        const todo = await todoUser.findById(req.params.id)
        if(!todo){
            res.status(404).json({success:false,message:"Cannot get todo"})
        }
        res.json({success:true,data:todo})
    } catch (error) {
        console.log(error)
        res.status(500).json({success:false,message:"False"})
    }
}

export const createTodo = async(req,res) =>{
    try {
        const {task , completed} = req.body;
        if(!task) return res.json({success:false,message:"Task is required"})
        const todo = await todoUser.create({task,completed})
        return res.status(200).json({success:true,data:todo})
    } catch (error) {
        console.log(error)
        return res.json({success:false,message:"Canot create Todo"})
    }
}

// using patch 
export const updateTodo = async(req,res)=>{
    try {
        const updates = req.body
        const todo = await todoUser.findByIdAndUpdate(
            req.params.id,
            updates,
          {new : true, runValidators: true }  
        )
//new: true	
// Return the updated document instead of the old one.
// runValidators: true	
// Enforce your schema validation rules (like required, min length, etc.) when updating.
// Without runValidators, Mongoose might skip validation for updates.
// Without new: true, it would return the old, pre-update document.
        
        if (!todo) return res.status(404).json({ success: false, message: "Not found" });
        res.json({ success: true, data: todo });
    } catch (error) {
        console.log(error)
          res.status(500).json({ success: false, message: "Error While Updating the todo" });
    }
}

export const deleteTodo = async(req,res)=>{
    try {
        const todo = await todoUser.findByIdAndDelete(req.params.id)
        if (!todo) return res.status(404).json({ success: false, message: "Not found" });
        res.json({ success: true,message:"Deleted Successfully" });

    } catch (error) {
         res.status(500).json({ success: false, message: "Server error" });
    }
}