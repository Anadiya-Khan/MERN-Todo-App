import express from "express"
import { createTodo, deleteTodo, getAllTodo, getTodoById, updateTodo } from "../controllers/todoController.js"

const router = express.Router()

router.get("/todo",getAllTodo)
router.get("/todo/:id",getTodoById)
router.post("/todo",createTodo)
router.patch("/todo/:id",updateTodo)
router.delete("/todo/:id",deleteTodo)

export default router